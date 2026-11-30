/* ==========================================================================
   EXPO SALON — MULTI-STEP APPOINTMENT BOOKING WIZARD (booking.js)
   Steps:
   1. Select Service(s)
   2. Select Stylist (filtered by service category)
   3. Select Date (Interactive calendar, disables past dates & Sundays)
   4. Select Time (Accounts for opening hours, duration, and local bookings)
   5. Customer Information (Validated form)
   6. Review & Confirm
   7. Success Screen + LocalStorage Persistence + Reschedule & Cancel
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("bookingWizardRoot")) return;
  initBookingSystem();
});

function initBookingSystem() {
  const wizardRoot = document.getElementById("bookingWizardRoot");
  const summaryRoot = document.getElementById("bookingSummaryRoot");
  const myApptsRoot = document.getElementById("myAppointmentsList");
  const cancelModal = document.getElementById("cancelConfirmModal");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const state = {
    step: 1,
    activeCategoryFilter: "all",
    selectedServiceIds: [],
    selectedStylistId: null, // 'any', 'mickey', 'lily', 'vivian'
    calendarMonth: today.getMonth(),
    calendarYear: today.getFullYear(),
    selectedDate: "", // YYYY-MM-DD
    selectedTime: "", // e.g., '10:30 AM'
    customer: {
      name: "",
      email: "",
      phone: "",
      notes: ""
    },
    editingAppointmentId: null,
    confirmedAppointment: null,
    pendingCancelId: null
  };

  // Preselect from URL params (?service=... or ?stylist=...)
  const params = new URLSearchParams(window.location.search);
  const preService = params.get("service");
  const preStylist = params.get("stylist");

  if (preService && EXPO_DATA.services.some((s) => s.id === preService)) {
    state.selectedServiceIds = [preService];
    const svcObj = EXPO_DATA.services.find((s) => s.id === preService);
    if (svcObj) state.activeCategoryFilter = svcObj.categoryId;
  }

  if (preStylist && EXPO_DATA.team.some((t) => t.id === preStylist)) {
    state.selectedStylistId = preStylist;
    const styObj = EXPO_DATA.team.find((t) => t.id === preStylist);
    if (styObj && state.selectedServiceIds.length === 0) {
      state.activeCategoryFilter = styObj.categories[0];
    }
  }

  /* ── COMPUTED HELPERS ── */
  function getSelectedServices() {
    return EXPO_DATA.services.filter((s) => state.selectedServiceIds.includes(s.id));
  }

  function getTotalPrice() {
    return getSelectedServices().reduce((sum, s) => sum + s.price, 0);
  }

  function getTotalDuration() {
    return getSelectedServices().reduce((sum, s) => sum + s.duration, 0);
  }

  function getRelevantStylists() {
    const selectedServices = getSelectedServices();
    if (!selectedServices.length) return EXPO_DATA.team;
    const selectedCats = [...new Set(selectedServices.map((s) => s.categoryId))];

    // Return stylists who cover at least one of the selected service categories
    const matching = EXPO_DATA.team.filter((member) =>
      selectedCats.some((catId) => member.categories.includes(catId))
    );
    return matching.length ? matching : EXPO_DATA.team;
  }

  function getStylistLabel(stylistId) {
    if (!stylistId) return "Not selected";
    if (stylistId === "any") return "Any Available Professional";
    const found = EXPO_DATA.team.find((t) => t.id === stylistId);
    return found ? `${found.name} (${found.role})` : "Any Available Professional";
  }

  function formatDateHuman(dateStr) {
    if (!dateStr) return "Not selected";
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-US", {
      weekday: "short",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  function toDateInputString(year, monthIndex, day) {
    const mm = String(monthIndex + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  }

  /* ── TIME SLOT GENERATION & OVERLAP CHECK ── */
  function generateTimeSlotsForDate(dateStr) {
    if (!dateStr) return [];
    const [y, m, d] = dateStr.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    const dayOfWeek = dateObj.getDay(); // 0 = Sun, 6 = Sat

    if (dayOfWeek === 0) return []; // Closed Sundays

    const openMinutes = 10 * 60; // 10:00 AM
    const closeMinutes = dayOfWeek === 6 ? 16 * 60 : 18 * 60; // 4:00 PM Sat, 6:00 PM Mon-Fri
    const duration = Math.max(getTotalDuration(), 15);

    // Existing saved appointments for the same date (excluding one currently being rescheduled)
    const saved = getStoredAppointments().filter(
      (appt) => appt.date === dateStr && appt.id !== state.editingAppointmentId
    );

    // Deterministic baseline demo busy intervals so the schedule looks realistic
    const daySeed = (y * 37 + m * 13 + d) % 3;
    const demoBusyBlocks = [
      { start: 11 * 60, end: 11 * 60 + 45, stylistId: "mickey" },
      { start: 13 * 60 + 30, end: 14 * 60 + 30, stylistId: "lily" },
      { start: 14 * 60, end: 15 * 60, stylistId: "vivian" }
    ];
    if (daySeed === 1) {
      demoBusyBlocks.push({ start: 10 * 60 + 30, end: 11 * 60 + 15, stylistId: "vivian" });
    } else if (daySeed === 2) {
      demoBusyBlocks.push({ start: 15 * 60, end: 16 * 60, stylistId: "mickey" });
    }

    const slots = [];
    for (let startMin = openMinutes; startMin + duration <= closeMinutes; startMin += 30) {
      const endMin = startMin + duration;
      const label = formatMinutesToTime(startMin);
      const endLabel = formatMinutesToTime(endMin);

      // Check overlap with saved user appointments in LocalStorage
      let bookedBySaved = false;
      for (const appt of saved) {
        const apptStart = parseTimeToMinutes(appt.time);
        const apptEnd = apptStart + (appt.totalDuration || 30);
        const sameStylistOrAny =
          state.selectedStylistId === "any" ||
          appt.stylistId === "any" ||
          appt.stylistId === state.selectedStylistId;
        if (sameStylistOrAny && startMin < apptEnd && endMin > apptStart) {
          bookedBySaved = true;
          break;
        }
      }

      // Check overlap with illustrative baseline busy blocks
      let bookedByDemo = false;
      for (const blk of demoBusyBlocks) {
        const matchesStylist =
          state.selectedStylistId === blk.stylistId ||
          (state.selectedStylistId === "any" && blk.start === 13 * 60 + 30 && daySeed === 0);
        if (matchesStylist && startMin < blk.end && endMin > blk.start) {
          bookedByDemo = true;
          break;
        }
      }

      slots.push({
        time: label,
        endTime: endLabel,
        available: !bookedBySaved && !bookedByDemo,
        reason: bookedBySaved ? "Booked (Your Session)" : bookedByDemo ? "Reserved (Demo)" : "Available"
      });
    }

    return slots;
  }

  /* ── RENDER LIVE SIDEBAR SUMMARY ── */
  function renderSummarySidebar() {
    if (!summaryRoot) return;
    const selectedServices = getSelectedServices();
    const totalDuration = getTotalDuration();
    const totalPrice = getTotalPrice();

    const servicesHtml = selectedServices.length
      ? selectedServices
          .map(
            (s) => `
          <div class="summary-item">
            <span class="summary-item-lbl">${s.name} (${s.duration}m)</span>
            <span class="summary-item-val">$${s.price}</span>
          </div>
        `
          )
          .join("")
      : `<p style="font-size: 0.85rem; color: var(--text-secondary);">No services selected yet.</p>`;

    summaryRoot.innerHTML = `
      <div class="summary-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
          <span class="demo-badge">Illustrative Demo Summary</span>
          ${state.editingAppointmentId ? `<span class="demo-badge" style="color:var(--accent); border-color:var(--accent);">Rescheduling</span>` : ""}
        </div>
        <h3>Your Visit Summary</h3>
        <div class="summary-list">
          <div>
            <span class="form-label" style="display:block; margin-bottom:0.45rem;">Selected Service(s)</span>
            ${servicesHtml}
          </div>
          <div class="summary-divider"></div>
          <div class="summary-item">
            <span class="summary-item-lbl">Professional</span>
            <span class="summary-item-val">${getStylistLabel(state.selectedStylistId)}</span>
          </div>
          <div class="summary-item">
            <span class="summary-item-lbl">Date</span>
            <span class="summary-item-val">${formatDateHuman(state.selectedDate)}</span>
          </div>
          <div class="summary-item">
            <span class="summary-item-lbl">Time</span>
            <span class="summary-item-val">${state.selectedTime || "Not selected"}</span>
          </div>
          <div class="summary-item">
            <span class="summary-item-lbl">Est. Duration</span>
            <span class="summary-item-val">${totalDuration > 0 ? totalDuration + " min" : "—"}</span>
          </div>
          <div class="summary-divider"></div>
          <div class="summary-item" style="align-items:baseline;">
            <span class="summary-item-lbl" style="font-weight:600; color:var(--text-primary);">Estimated Demo Total</span>
            <span class="summary-item-val" style="font-family:var(--font-heading); font-size:1.75rem;">$${totalPrice}</span>
          </div>
        </div>
      </div>

      <div class="summary-card" style="background-color: var(--bg-white);">
        <h4 style="font-size: 1.2rem; margin-bottom: 0.75rem;">Illustrative Demo Hours</h4>
        <ul class="summary-list" style="font-size: 0.84rem;">
          <li class="summary-item"><span class="summary-item-lbl">Monday – Friday</span><span>10:00 AM – 6:00 PM</span></li>
          <li class="summary-item"><span class="summary-item-lbl">Saturday</span><span>10:00 AM – 4:00 PM</span></li>
          <li class="summary-item"><span class="summary-item-lbl">Sunday</span><span>Closed</span></li>
        </ul>
        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 1rem;">
          Hours, pricing, and availability shown are illustrative demo data and subject to confirmation.
          Need direct assistance? Call <a href="tel:+15124510127" style="color:var(--accent); font-weight:500;">+1 512-451-0127</a>.
        </p>
      </div>
    `;
  }

  /* ── PROGRESS BAR HTML ── */
  function renderProgressHeader() {
    const stepsMeta = [
      { num: 1, label: "1. Service" },
      { num: 2, label: "2. Stylist" },
      { num: 3, label: "3. Date" },
      { num: 4, label: "4. Time" },
      { num: 5, label: "5. Details" },
      { num: 6, label: "6. Confirm" }
    ];

    return `
      <div class="wizard-progress" aria-label="Booking Progress">
        ${stepsMeta
          .map((s) => {
            const cls =
              s.num === state.step
                ? "active"
                : s.num < state.step
                ? "completed"
                : "";
            return `
              <div class="progress-step ${cls}">
                <div class="progress-bar"></div>
                <span class="progress-label">${s.label}</span>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  /* ── RENDER MAIN WIZARD STEP ── */
  function renderWizard() {
    renderSummarySidebar();

    if (state.step === 7 && state.confirmedAppointment) {
      renderStep7Success();
      return;
    }

    let stepContentHtml = "";

    // STEP 1: SELECT SERVICE
    if (state.step === 1) {
      const filterTabsHtml = [
        { id: "all", name: "All Services" },
        ...EXPO_DATA.serviceCategories.map((c) => ({ id: c.id, name: c.name }))
      ]
        .map(
          (tab) => `
          <button type="button" class="booking-cat-tab ${state.activeCategoryFilter === tab.id ? "active" : ""}" data-cat="${tab.id}">
            ${tab.name}
          </button>
        `
        )
        .join("");

      const visibleServices =
        state.activeCategoryFilter === "all"
          ? EXPO_DATA.services
          : EXPO_DATA.services.filter((s) => s.categoryId === state.activeCategoryFilter);

      const servicesListHtml = visibleServices
        .map((svc) => {
          const isSelected = state.selectedServiceIds.includes(svc.id);
          return `
            <div class="selectable-service-item ${isSelected ? "selected" : ""}" data-service-id="${svc.id}" role="checkbox" aria-checked="${isSelected}" tabindex="0">
              <div class="service-check-left">
                <span class="custom-checkbox">✓</span>
                <div>
                  <div class="sel-service-title">${svc.name}</div>
                  <div class="sel-service-meta">${svc.duration} min · ${svc.description}</div>
                </div>
              </div>
              <div class="sel-service-price">$${svc.price}</div>
            </div>
          `;
        })
        .join("");

      stepContentHtml = `
        <div class="wizard-step-header">
          <span class="eyebrow">Step 1 of 6</span>
          <h2>Select Your Service(s)</h2>
          <p>Choose one or combine multiple services for your visit. All prices and durations are illustrative demo figures.</p>
        </div>
        <div class="booking-cat-tabs">
          ${filterTabsHtml}
        </div>
        <div class="selectable-service-list">
          ${servicesListHtml}
        </div>
        <div class="wizard-nav">
          <span style="font-size: 0.84rem; color: var(--text-secondary);">
            ${state.selectedServiceIds.length} service(s) selected
          </span>
          <button type="button" class="btn btn-primary" id="step1NextBtn" ${state.selectedServiceIds.length === 0 ? "disabled" : ""}>
            Continue to Stylist →
          </button>
        </div>
      `;
    }

    // STEP 2: SELECT STYLIST
    else if (state.step === 2) {
      const relevantStylists = getRelevantStylists();
      // Ensure current selection is valid
      if (
        state.selectedStylistId &&
        state.selectedStylistId !== "any" &&
        !relevantStylists.some((s) => s.id === state.selectedStylistId)
      ) {
        state.selectedStylistId = "any";
      }

      const stylistCardsHtml = [
        `
          <div class="stylist-option-card ${state.selectedStylistId === "any" ? "selected" : ""}" data-stylist-id="any" tabindex="0" role="radio" aria-checked="${state.selectedStylistId === "any"}">
            <div class="stylist-option-avatar" style="background-color: var(--accent);">★</div>
            <div class="stylist-option-info">
              <h4>Any Available Professional</h4>
              <p>We will pair you with the first available specialist for your selected service(s).</p>
            </div>
          </div>
        `,
        ...relevantStylists.map((member) => {
          const isSelected = state.selectedStylistId === member.id;
          return `
            <div class="stylist-option-card ${isSelected ? "selected" : ""}" data-stylist-id="${member.id}" tabindex="0" role="radio" aria-checked="${isSelected}">
              <div class="stylist-option-avatar">
                <img src="${member.image}" alt="${member.name}">
              </div>
              <div class="stylist-option-info">
                <h4>${member.name}</h4>
                <p>${member.role} · Sample Profile</p>
                <p style="margin-top:0.25rem; font-size:0.72rem; color:var(--accent);">${member.specialties.slice(0, 3).join(" • ")}</p>
              </div>
            </div>
          `;
        })
      ].join("");

      stepContentHtml = `
        <div class="wizard-step-header">
          <span class="eyebrow">Step 2 of 6</span>
          <h2>Select a Professional</h2>
          <p>Showing relevant sample professionals for your selected service category.</p>
        </div>
        <div class="stylist-select-grid">
          ${stylistCardsHtml}
        </div>
        <div class="wizard-nav">
          <button type="button" class="btn btn-outline" id="stepBackBtn">← Back</button>
          <button type="button" class="btn btn-primary" id="step2NextBtn" ${!state.selectedStylistId ? "disabled" : ""}>
            Continue to Date →
          </button>
        </div>
      `;
    }

    // STEP 3: SELECT DATE (INTERACTIVE CALENDAR)
    else if (state.step === 3) {
      const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];

      const firstDayOfMonth = new Date(state.calendarYear, state.calendarMonth, 1);
      const daysInMonth = new Date(state.calendarYear, state.calendarMonth + 1, 0).getDate();
      // Monday-first weekday offset (Mon=0 ... Sun=6)
      const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

      const isCurrentMonthAndYear =
        state.calendarYear === today.getFullYear() && state.calendarMonth === today.getMonth();

      let daysHtml = "";
      for (let i = 0; i < startOffset; i++) {
        daysHtml += `<div class="cal-day empty" aria-hidden="true"></div>`;
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(state.calendarYear, state.calendarMonth, day);
        cellDate.setHours(0, 0, 0, 0);
        const dateStr = toDateInputString(state.calendarYear, state.calendarMonth, day);
        const isPast = cellDate < today;
        const isSunday = cellDate.getDay() === 0;
        const isToday = cellDate.getTime() === today.getTime();
        const isSelected = state.selectedDate === dateStr;
        const isDisabled = isPast || isSunday;

        const classes = [
          "cal-day",
          isToday ? "today" : "",
          isSelected ? "selected" : "",
          isDisabled ? "disabled" : ""
        ]
          .filter(Boolean)
          .join(" ");

        daysHtml += `
          <button type="button" class="${classes}" data-date="${dateStr}" ${isDisabled ? "disabled" : ""} aria-label="${dateStr}">
            ${day}
          </button>
        `;
      }

      stepContentHtml = `
        <div class="wizard-step-header">
          <span class="eyebrow">Step 3 of 6</span>
          <h2>Choose a Date</h2>
          <p>Select an available day below. Past dates and Sundays (Closed) are disabled.</p>
        </div>

        <div class="calendar-container">
          <div class="calendar-header">
            <span class="calendar-month-label">${monthNames[state.calendarMonth]} ${state.calendarYear}</span>
            <div class="calendar-nav-btns">
              <button type="button" class="cal-nav-btn" id="calPrevMonth" ${isCurrentMonthAndYear ? "disabled" : ""} aria-label="Previous Month">←</button>
              <button type="button" class="cal-nav-btn" id="calNextMonth" aria-label="Next Month">→</button>
            </div>
          </div>

          <div class="calendar-weekdays">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>

          <div class="calendar-days-grid">
            ${daysHtml}
          </div>

          <div class="calendar-legend">
            <span><strong>Mon–Fri:</strong> 10 AM – 6 PM</span>
            <span><strong>Sat:</strong> 10 AM – 4 PM</span>
            <span><strong>Sun:</strong> Closed</span>
            <span><em>(Illustrative demo hours)</em></span>
          </div>
        </div>

        <div class="wizard-nav">
          <button type="button" class="btn btn-outline" id="stepBackBtn">← Back</button>
          <button type="button" class="btn btn-primary" id="step3NextBtn" ${!state.selectedDate ? "disabled" : ""}>
            Continue to Time →
          </button>
        </div>
      `;
    }

    // STEP 4: SELECT TIME
    else if (state.step === 4) {
      const slots = generateTimeSlotsForDate(state.selectedDate);
      if (state.selectedTime && !slots.some((s) => s.time === state.selectedTime && s.available)) {
        state.selectedTime = "";
      }

      const slotsHtml = slots.length
        ? slots
            .map((slot) => {
              const isSelected = state.selectedTime === slot.time;
              return `
                <button type="button" class="time-slot-btn ${isSelected ? "selected" : ""}" data-time="${slot.time}" ${!slot.available ? "disabled" : ""}>
                  ${slot.time}
                  <span class="time-slot-sub">${slot.available ? "Ends " + slot.endTime : slot.reason}</span>
                </button>
              `;
            })
            .join("")
        : `<p style="grid-column: 1 / -1; color: var(--error);">No time slots fit your combined service duration (${getTotalDuration()} min) on this date.</p>`;

      stepContentHtml = `
        <div class="wizard-step-header">
          <span class="eyebrow">Step 4 of 6</span>
          <h2>Select a Time Slot</h2>
          <p>Available times for <strong>${formatDateHuman(state.selectedDate)}</strong> with <strong>${getStylistLabel(state.selectedStylistId)}</strong> (${getTotalDuration()} min total duration).</p>
        </div>

        <div class="timeslots-grid">
          ${slotsHtml}
        </div>

        <div class="wizard-nav">
          <button type="button" class="btn btn-outline" id="stepBackBtn">← Back</button>
          <button type="button" class="btn btn-primary" id="step4NextBtn" ${!state.selectedTime ? "disabled" : ""}>
            Continue to Details →
          </button>
        </div>
      `;
    }

    // STEP 5: CUSTOMER INFORMATION
    else if (state.step === 5) {
      stepContentHtml = `
        <div class="wizard-step-header">
          <span class="eyebrow">Step 5 of 6</span>
          <h2>Guest Information</h2>
          <p>Enter your contact details for this simulated appointment request.</p>
        </div>

        <div class="form-grid">
          <div class="form-group full-width">
            <label class="form-label" for="custName">Full Name *</label>
            <input type="text" id="custName" class="form-control" placeholder="e.g., Elena Vance" value="${escapeHtml(state.customer.name)}">
            <span class="field-error" id="errCustName">Please enter your full name (at least 2 characters).</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="custEmail">Email Address *</label>
            <input type="email" id="custEmail" class="form-control" placeholder="elena@example.com" value="${escapeHtml(state.customer.email)}">
            <span class="field-error" id="errCustEmail">Please enter a valid email address.</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="custPhone">Phone Number *</label>
            <input type="tel" id="custPhone" class="form-control" placeholder="(512) 555-0192" value="${escapeHtml(state.customer.phone)}">
            <span class="field-error" id="errCustPhone">Please enter a valid 10-digit phone number.</span>
          </div>

          <div class="form-group full-width">
            <label class="form-label" for="custNotes">Additional Notes (Optional)</label>
            <textarea id="custNotes" class="form-control" rows="3" placeholder="Any preferences, hair history, or notes for your visit...">${escapeHtml(state.customer.notes)}</textarea>
          </div>
        </div>

        <div class="wizard-nav">
          <button type="button" class="btn btn-outline" id="stepBackBtn">← Back</button>
          <button type="button" class="btn btn-primary" id="step5NextBtn">
            Review Appointment →
          </button>
        </div>
      `;
    }

    // STEP 6: REVIEW AND CONFIRM
    else if (state.step === 6) {
      const selectedServices = getSelectedServices();
      const totalDuration = getTotalDuration();
      const totalPrice = getTotalPrice();
      const endMin = parseTimeToMinutes(state.selectedTime) + totalDuration;

      stepContentHtml = `
        <div class="wizard-step-header">
          <span class="eyebrow">Step 6 of 6</span>
          <h2>Review & Confirm</h2>
          <p>Please verify your simulated booking details below before confirming.</p>
        </div>

        <div class="review-box">
          <div class="review-row">
            <span class="review-label">Selected Service(s)</span>
            <span class="review-value">${selectedServices.map((s) => `${s.name} ($${s.price})`).join("<br>")}</span>
          </div>
          <div class="review-row">
            <span class="review-label">Professional</span>
            <span class="review-value">${getStylistLabel(state.selectedStylistId)}</span>
          </div>
          <div class="review-row">
            <span class="review-label">Date</span>
            <span class="review-value">${formatDateHuman(state.selectedDate)}</span>
          </div>
          <div class="review-row">
            <span class="review-label">Time & Duration</span>
            <span class="review-value">${state.selectedTime} – ${formatMinutesToTime(endMin)} (${totalDuration} min)</span>
          </div>
          <div class="review-row">
            <span class="review-label">Guest Name</span>
            <span class="review-value">${escapeHtml(state.customer.name)}</span>
          </div>
          <div class="review-row">
            <span class="review-label">Contact</span>
            <span class="review-value">${escapeHtml(state.customer.email)}<br>${escapeHtml(state.customer.phone)}</span>
          </div>
          ${
            state.customer.notes
              ? `<div class="review-row"><span class="review-label">Notes</span><span class="review-value">${escapeHtml(state.customer.notes)}</span></div>`
              : ""
          }
          <div class="review-total-row">
            <span class="review-label" style="color:var(--text-primary); font-weight:600;">Total Illustrative Demo Price</span>
            <span class="review-total-price">$${totalPrice}</span>
          </div>
        </div>

        <p style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 1.15rem;">
          <strong>Demo Notice:</strong> Confirming saves this appointment in your browser's LocalStorage to demonstrate the booking experience. No real email, SMS, or payment is processed.
        </p>

        <div class="wizard-nav">
          <button type="button" class="btn btn-outline" id="stepBackBtn">← Back</button>
          <button type="button" class="btn btn-primary" id="confirmBookingBtn">
            ${state.editingAppointmentId ? "Save Rescheduled Appointment" : "Confirm Appointment"}
          </button>
        </div>
      `;
    }

    wizardRoot.innerHTML = renderProgressHeader() + stepContentHtml;
    bindWizardEvents();
  }

  /* ── STEP 7: SUCCESS SCREEN ── */
  function renderStep7Success() {
    const appt = state.confirmedAppointment;
    wizardRoot.innerHTML = `
      <div class="booking-success">
        <div class="success-check">✓</div>
        <span class="eyebrow center">Simulated Booking Complete</span>
        <h2 class="section-title" style="margin-bottom:0.4rem;">Your Appointment Request is Ready!</h2>
        <p style="color:var(--text-secondary); max-width:500px; margin:0 auto;">
          This demo appointment has been saved locally in your current browser session. You can view, print, reschedule, or cancel it below at any time.
        </p>
        <div class="booking-ref-pill">Booking Reference: <strong>${appt.reference}</strong></div>

        <div class="review-box" style="text-align:left; margin-bottom:2rem;">
          <div class="review-row">
            <span class="review-label">Salon Location</span>
            <span class="review-value">Expo Salon · 5555 N Lamar Blvd # C119, Austin, TX</span>
          </div>
          <div class="review-row">
            <span class="review-label">Service(s)</span>
            <span class="review-value">${appt.serviceNames.join(", ")}</span>
          </div>
          <div class="review-row">
            <span class="review-label">Professional</span>
            <span class="review-value">${appt.stylistLabel}</span>
          </div>
          <div class="review-row">
            <span class="review-label">Date & Time</span>
            <span class="review-value">${formatDateHuman(appt.date)} at ${appt.time} (${appt.totalDuration} min)</span>
          </div>
          <div class="review-row">
            <span class="review-label">Guest</span>
            <span class="review-value">${escapeHtml(appt.customer.name)} · ${escapeHtml(appt.customer.phone)}</span>
          </div>
          <div class="review-total-row">
            <span class="review-label">Estimated Demo Total</span>
            <span class="review-total-price">$${appt.totalPrice}</span>
          </div>
        </div>

        <div class="hero-cta-group no-print" style="justify-content:center; margin-bottom:0;">
          <button type="button" class="btn btn-outline" id="printSummaryBtn">Print / Save Summary</button>
          <button type="button" class="btn btn-outline" id="bookAnotherBtn">Book Another Visit</button>
          <a href="index.html" class="btn btn-primary">Back to Home</a>
        </div>
      </div>
    `;

    const printBtn = document.getElementById("printSummaryBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const anotherBtn = document.getElementById("bookAnotherBtn");
    if (anotherBtn) {
      anotherBtn.addEventListener("click", () => {
        resetWizardState();
        renderWizard();
      });
    }
  }

  /* ── EVENT BINDING FOR EACH WIZARD STEP ── */
  function bindWizardEvents() {
    const backBtn = document.getElementById("stepBackBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (state.step > 1) {
          state.step -= 1;
          renderWizard();
        }
      });
    }

    // Step 1 bindings
    if (state.step === 1) {
      wizardRoot.querySelectorAll(".booking-cat-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          state.activeCategoryFilter = tab.dataset.cat;
          renderWizard();
        });
      });

      const toggleService = (id) => {
        if (state.selectedServiceIds.includes(id)) {
          state.selectedServiceIds = state.selectedServiceIds.filter((x) => x !== id);
        } else {
          state.selectedServiceIds.push(id);
        }
        renderWizard();
      };

      wizardRoot.querySelectorAll(".selectable-service-item").forEach((item) => {
        const id = item.dataset.serviceId;
        item.addEventListener("click", () => toggleService(id));
        item.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleService(id);
          }
        });
      });

      const next1 = document.getElementById("step1NextBtn");
      if (next1) {
        next1.addEventListener("click", () => {
          if (state.selectedServiceIds.length > 0) {
            state.step = 2;
            renderWizard();
          }
        });
      }
    }

    // Step 2 bindings
    if (state.step === 2) {
      const selectStylist = (id) => {
        state.selectedStylistId = id;
        renderWizard();
      };

      wizardRoot.querySelectorAll(".stylist-option-card").forEach((card) => {
        const id = card.dataset.stylistId;
        card.addEventListener("click", () => selectStylist(id));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectStylist(id);
          }
        });
      });

      const next2 = document.getElementById("step2NextBtn");
      if (next2) {
        next2.addEventListener("click", () => {
          if (state.selectedStylistId) {
            state.step = 3;
            renderWizard();
          }
        });
      }
    }

    // Step 3 bindings (Calendar)
    if (state.step === 3) {
      const prevM = document.getElementById("calPrevMonth");
      const nextM = document.getElementById("calNextMonth");

      if (prevM) {
        prevM.addEventListener("click", () => {
          state.calendarMonth -= 1;
          if (state.calendarMonth < 0) {
            state.calendarMonth = 11;
            state.calendarYear -= 1;
          }
          renderWizard();
        });
      }

      if (nextM) {
        nextM.addEventListener("click", () => {
          state.calendarMonth += 1;
          if (state.calendarMonth > 11) {
            state.calendarMonth = 0;
            state.calendarYear += 1;
          }
          renderWizard();
        });
      }

      wizardRoot.querySelectorAll(".cal-day:not(.disabled):not(.empty)").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedDate = btn.dataset.date;
          renderWizard();
        });
      });

      const next3 = document.getElementById("step3NextBtn");
      if (next3) {
        next3.addEventListener("click", () => {
          if (state.selectedDate) {
            state.step = 4;
            renderWizard();
          }
        });
      }
    }

    // Step 4 bindings (Time slots)
    if (state.step === 4) {
      wizardRoot.querySelectorAll(".time-slot-btn:not(:disabled)").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedTime = btn.dataset.time;
          renderWizard();
        });
      });

      const next4 = document.getElementById("step4NextBtn");
      if (next4) {
        next4.addEventListener("click", () => {
          if (state.selectedTime) {
            state.step = 5;
            renderWizard();
          }
        });
      }
    }

    // Step 5 bindings (Customer Form Validation)
    if (state.step === 5) {
      const next5 = document.getElementById("step5NextBtn");
      if (next5) {
        next5.addEventListener("click", () => {
          const nameInput = document.getElementById("custName");
          const emailInput = document.getElementById("custEmail");
          const phoneInput = document.getElementById("custPhone");
          const notesInput = document.getElementById("custNotes");

          const nameVal = nameInput.value.trim();
          const emailVal = emailInput.value.trim();
          const phoneVal = phoneInput.value.trim();
          const notesVal = notesInput.value.trim();

          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          const digitsOnly = phoneVal.replace(/\D/g, "");

          let isValid = true;

          const toggleErr = (inp, errId, show) => {
            inp.classList.toggle("invalid", show);
            const el = document.getElementById(errId);
            if (el) el.classList.toggle("visible", show);
          };

          if (nameVal.length < 2) {
            toggleErr(nameInput, "errCustName", true);
            isValid = false;
          } else {
            toggleErr(nameInput, "errCustName", false);
          }

          if (!emailRegex.test(emailVal)) {
            toggleErr(emailInput, "errCustEmail", true);
            isValid = false;
          } else {
            toggleErr(emailInput, "errCustEmail", false);
          }

          if (digitsOnly.length < 10) {
            toggleErr(phoneInput, "errCustPhone", true);
            isValid = false;
          } else {
            toggleErr(phoneInput, "errCustPhone", false);
          }

          if (!isValid) return;

          state.customer = {
            name: nameVal,
            email: emailVal,
            phone: phoneVal,
            notes: notesVal
          };
          state.step = 6;
          renderWizard();
        });
      }
    }

    // Step 6 bindings (Confirm & Save to LocalStorage)
    if (state.step === 6) {
      const confirmBtn = document.getElementById("confirmBookingBtn");
      if (confirmBtn) {
        confirmBtn.addEventListener("click", () => {
          const selectedServices = getSelectedServices();
          const refCode =
            state.editingAppointmentId ||
            "EXP-" + Math.floor(100000 + Math.random() * 900000);

          const appointmentRecord = {
            id: refCode,
            reference: refCode,
            serviceIds: [...state.selectedServiceIds],
            serviceNames: selectedServices.map((s) => s.name),
            stylistId: state.selectedStylistId,
            stylistLabel: getStylistLabel(state.selectedStylistId),
            date: state.selectedDate,
            time: state.selectedTime,
            totalDuration: getTotalDuration(),
            totalPrice: getTotalPrice(),
            customer: { ...state.customer },
            createdAt: new Date().toISOString()
          };

          const existing = getStoredAppointments();
          let updated;
          if (state.editingAppointmentId) {
            updated = existing.map((item) =>
              item.id === state.editingAppointmentId ? appointmentRecord : item
            );
          } else {
            updated = [appointmentRecord, ...existing];
          }

          saveStoredAppointments(updated);
          state.confirmedAppointment = appointmentRecord;
          state.editingAppointmentId = null;
          state.step = 7;

          renderWizard();
          renderMyAppointments();
          if (typeof showToast === "function") {
            showToast(`Demo appointment ${appointmentRecord.reference} saved!`);
          }
        });
      }
    }
  }

  /* ── RESET WIZARD ── */
  function resetWizardState() {
    state.step = 1;
    state.selectedServiceIds = [];
    state.selectedStylistId = null;
    state.selectedDate = "";
    state.selectedTime = "";
    state.editingAppointmentId = null;
    state.confirmedAppointment = null;
  }

  /* ── MY APPOINTMENTS (LOCALSTORAGE MANAGEMENT, RESCHEDULE & CANCEL) ── */
  function renderMyAppointments() {
    if (!myApptsRoot) return;
    const list = getStoredAppointments();

    if (list.length === 0) {
      myApptsRoot.innerHTML = `
        <div style="grid-column: 1 / -1; background-color: var(--bg-white); border: 1px solid var(--border); padding: 2.25rem; text-align: center;">
          <p style="font-family: var(--font-heading); font-size: 1.45rem; margin-bottom: 0.35rem;">No Saved Demo Appointments Yet</p>
          <p style="font-size: 0.88rem; color: var(--text-secondary);">
            Complete the booking wizard above to see your simulated appointments appear here for rescheduling or cancellation.
          </p>
        </div>
      `;
      return;
    }

    myApptsRoot.innerHTML = list
      .map(
        (appt) => `
        <article class="appointment-card" data-appt-id="${appt.id}">
          <div>
            <div class="appt-card-header">
              <span class="appt-ref">REF: ${appt.reference}</span>
              <span class="appt-status">Saved (Demo)</span>
            </div>
            <h3 style="font-size: 1.45rem; margin: 0.9rem 0 0.35rem;">${appt.serviceNames.join(" + ")}</h3>
            <p style="font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
              With <strong>${appt.stylistLabel}</strong>
            </p>
            <div class="summary-list" style="font-size: 0.84rem;">
              <div class="summary-item">
                <span class="summary-item-lbl">Date & Time</span>
                <span class="summary-item-val">${formatDateHuman(appt.date)} · ${appt.time}</span>
              </div>
              <div class="summary-item">
                <span class="summary-item-lbl">Duration & Demo Total</span>
                <span class="summary-item-val">${appt.totalDuration} min · $${appt.totalPrice}</span>
              </div>
              <div class="summary-item">
                <span class="summary-item-lbl">Guest</span>
                <span class="summary-item-val">${escapeHtml(appt.customer.name)} (${escapeHtml(appt.customer.phone)})</span>
              </div>
            </div>
          </div>

          <div class="appt-actions">
            <button type="button" class="btn btn-outline btn-sm js-reschedule-btn" data-id="${appt.id}">
              Reschedule
            </button>
            <button type="button" class="btn btn-outline btn-sm js-cancel-btn" data-id="${appt.id}" style="border-color: var(--error); color: var(--error);">
              Cancel Appointment
            </button>
          </div>
        </article>
      `
      )
      .join("");

    // Bind Reschedule
    myApptsRoot.querySelectorAll(".js-reschedule-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const appt = getStoredAppointments().find((a) => a.id === btn.dataset.id);
        if (!appt) return;

        state.editingAppointmentId = appt.id;
        state.selectedServiceIds = [...appt.serviceIds];
        state.selectedStylistId = appt.stylistId;
        state.selectedDate = appt.date;
        state.selectedTime = appt.time;
        state.customer = { ...appt.customer };

        if (appt.date) {
          const [y, m] = appt.date.split("-").map(Number);
          state.calendarYear = y;
          state.calendarMonth = m - 1;
        }

        state.step = 3; // Jump right to Date selection with everything prefilled (user can also click Back to change service/stylist)
        renderWizard();
        wizardRoot.scrollIntoView({ behavior: "smooth", block: "start" });
        if (typeof showToast === "function") {
          showToast(`Loaded ${appt.reference} for rescheduling.`);
        }
      });
    });

    // Bind Cancel with confirmation modal
    myApptsRoot.querySelectorAll(".js-cancel-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pendingCancelId = btn.dataset.id;
        if (cancelModal) {
          const refLabel = document.getElementById("cancelModalRef");
          if (refLabel) refLabel.textContent = state.pendingCancelId;
          cancelModal.classList.add("open");
        }
      });
    });
  }

  // Bind Cancel Confirmation Modal Buttons
  if (cancelModal) {
    const closeCancelBtn = document.getElementById("closeCancelModalBtn");
    const confirmCancelBtn = document.getElementById("confirmCancelApptBtn");

    if (closeCancelBtn) {
      closeCancelBtn.addEventListener("click", () => {
        state.pendingCancelId = null;
        cancelModal.classList.remove("open");
      });
    }

    if (confirmCancelBtn) {
      confirmCancelBtn.addEventListener("click", () => {
        if (!state.pendingCancelId) return;
        const removedRef = state.pendingCancelId;
        const remaining = getStoredAppointments().filter((a) => a.id !== removedRef);
        saveStoredAppointments(remaining);
        state.pendingCancelId = null;
        cancelModal.classList.remove("open");
        renderMyAppointments();
        renderWizard();
        if (typeof showToast === "function") {
          showToast(`Cancelled demo appointment ${removedRef}.`);
        }
      });
    }
  }

  // Initial render
  renderWizard();
  renderMyAppointments();
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
