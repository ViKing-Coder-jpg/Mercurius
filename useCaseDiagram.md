flowchart LR

%% Actors
Renter((Renter))
Owner((Owner))
Admin((Admin))
PaymentGateway((Payment Gateway))

%% Renter Use Cases
R1[Register/Login]
R2[Browse Products]
R3[Search & Filter]
R4[Book Product]
R5[Make Payment]
R6[Cancel Booking]
R7[Leave Review]

Renter --> R1
Renter --> R2
Renter --> R3
Renter --> R4
Renter --> R5
Renter --> R6
Renter --> R7

%% Owner Use Cases
O1[Add Product]
O2[Edit Product]
O3[Delete Product]
O4[Accept Booking]
O5[Reject Booking]
O6[Manage Availability]
O7[View Earnings]

Owner --> O1
Owner --> O2
Owner --> O3
Owner --> O4
Owner --> O5
Owner --> O6
Owner --> O7

%% Admin Use Cases
A1[Suspend User]
A2[Remove Product]
A3[View Reports]
A4[Resolve Disputes]

Admin --> A1
Admin --> A2
Admin --> A3
Admin --> A4

%% External System
R5 --> PaymentGateway
PaymentGateway --> R5