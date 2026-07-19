/* ==========================================================================
   ROYAL KONDATTAM — booking.js (Multi-step Booking Wizard)
   ========================================================================== */
$(function () {
  if (!$('#bookingForm').length) return;

  let currentStep = 1;
  const totalSteps = 4;
  let selectedEvent = null;
  let selectedServices = [];

  const $steps = $('.wizard-step');
  const $panes = $('.wizard-pane');
  const $prevBtn = $('#prevBtn');
  const $nextBtn = $('#nextBtn');

  function updateStepsUI() {
    $steps.each(function () {
      const step = parseInt($(this).data('step'));
      $(this).removeClass('active done');
      if (step < currentStep) $(this).addClass('done');
      if (step === currentStep) $(this).addClass('active');
    });
    $panes.addClass('d-none');
    $panes.filter(`[data-pane="${currentStep}"]`).removeClass('d-none');
    $prevBtn.prop('disabled', currentStep === 1);
    $nextBtn.text(currentStep === totalSteps ? 'Submit Booking' : 'Continue');
    $('html, body').animate({ scrollTop: $('.wizard-steps').offset().top - 120 }, 400);
  }

  /* Single-select for event type */
  $('#eventChoices').on('click', '.choice-card', function () {
    $('#eventChoices .choice-card').removeClass('selected');
    $(this).addClass('selected');
    selectedEvent = $(this).data('value');
  });

  /* Multi-select for services */
  $('#serviceChoices').on('click', '.choice-card', function () {
    $(this).toggleClass('selected');
    const val = $(this).data('value');
    if ($(this).hasClass('selected')) {
      if (!selectedServices.includes(val)) selectedServices.push(val);
    } else {
      selectedServices = selectedServices.filter((s) => s !== val);
    }
  });

  function buildReview() {
    const date = $('#fDate').val() || 'Not specified';
    const time = $('#fTime').val() || 'Not specified';
    const venue = $('#fVenue').val() || 'Not specified';
    const location = $('#fLocation').val() || 'Not specified';
    const guests = $('#fGuests').val() || 'Not specified';
    const budget = $('#fBudget').val() || 'Not specified';
    const name = $('#fName').val() || 'Not specified';
    const contact = $('#fContact').val() || 'Not specified';
    const requirements = $('#fRequirements').val() || 'None';

    const html = `
      <div class="review-row"><span>Event Type</span><span>${selectedEvent || 'Not selected'}</span></div>
      <div class="review-row"><span>Services</span><span>${selectedServices.length ? selectedServices.join(', ') : 'Not selected'}</span></div>
      <div class="review-row"><span>Date</span><span>${date}</span></div>
      <div class="review-row"><span>Time</span><span>${time}</span></div>
      <div class="review-row"><span>Venue</span><span>${venue}</span></div>
      <div class="review-row"><span>Location</span><span>${location}</span></div>
      <div class="review-row"><span>Expected Guests</span><span>${guests}</span></div>
      <div class="review-row"><span>Budget</span><span>&#8377;${budget}</span></div>
      <div class="review-row"><span>Name</span><span>${name}</span></div>
      <div class="review-row"><span>Contact</span><span>${contact}</span></div>
      <div class="review-row" style="border-bottom:none;"><span>Special Requirements</span><span>${requirements}</span></div>
    `;
    $('#reviewSummary').html(html);
  }

  function validateStep(step) {
    if (step === 1 && !selectedEvent) {
      alert('Please select an event type to continue.');
      return false;
    }
    if (step === 2 && selectedServices.length === 0) {
      alert('Please select at least one service to continue.');
      return false;
    }
    if (step === 3 && (!$('#fDate').val() || !$('#fVenue').val() || !$('#fName').val() || !$('#fContact').val())) {
      alert('Please fill in Date, Venue, Name and Contact to continue.');
      return false;
    }
    return true;
  }

  $nextBtn.on('click', function () {
    if (!validateStep(currentStep)) return;

    if (currentStep === totalSteps) {
      // Submit
      const $btn = $(this);
      $btn.prop('disabled', true).text('Submitting...');
      setTimeout(function () {
        $('.wizard-pane').addClass('d-none');
        $('.wizard-pane[data-pane="success"]').removeClass('d-none');
        $('#wizardNav').addClass('d-none');
        $('#wizardSteps').addClass('d-none');
        $('html, body').animate({ scrollTop: $('.booking-panel').offset().top - 120 }, 400);
      }, 1200);
      return;
    }

    currentStep++;
    if (currentStep === 4) buildReview();
    updateStepsUI();
  });

  $prevBtn.on('click', function () {
    if (currentStep > 1) {
      currentStep--;
      updateStepsUI();
    }
  });

  /* Pre-select event type from ?type= query param (deep-linked from event pages) */
  (function preselectFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const type = params.get('type');
    if (type) {
      const $match = $('#eventChoices .choice-card').filter(function () {
        return $(this).data('value').toString().toLowerCase() === type.toLowerCase();
      });
      if ($match.length) {
        $match.addClass('selected');
        selectedEvent = $match.data('value');
      }
    }
  })();

  updateStepsUI();
});
