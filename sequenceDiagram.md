sequenceDiagram
    actor Renter
    participant Frontend
    participant BookingController
    participant BookingService
    participant BookingRepository
    participant PaymentGateway
    participant PaymentController
    participant Owner

    Renter->>Frontend: Select product & dates
    Frontend->>BookingController: Create Booking Request
    BookingController->>BookingService: validateAndCreate()
    BookingService->>BookingService: Check availability
    BookingService->>BookingService: Calculate total price
    BookingService->>BookingRepository: Save Booking (Pending)
    BookingRepository-->>BookingService: Booking Created
    BookingService-->>Frontend: Booking Response

    Frontend->>PaymentGateway: Process Payment
    PaymentGateway-->>PaymentController: Payment Callback
    PaymentController->>BookingService: Confirm Payment
    BookingService->>BookingRepository: Update Status (Approved)

    BookingService-->>Owner: Notify Owner
    BookingService-->>Renter: Booking Confirmed