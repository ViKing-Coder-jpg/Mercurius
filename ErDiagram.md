erDiagram

USERS {
    int id PK
    string name
    string email
    string password
    string role
    boolean is_suspended
    datetime created_at
}

PRODUCTS {
    int id PK
    string title
    string description
    float price_per_day
    string category
    int owner_id FK
    datetime created_at
}

BOOKINGS {
    int id PK
    int renter_id FK
    int product_id FK
    date start_date
    date end_date
    float total_price
    string status
    datetime created_at
}

PAYMENTS {
    int id PK
    int booking_id FK
    float amount
    string status
    string payment_method
    string transaction_id
}

REVIEWS {
    int id PK
    int booking_id FK
    int rating
    string comment
}

USERS ||--o{ PRODUCTS : owns
USERS ||--o{ BOOKINGS : makes
PRODUCTS ||--o{ BOOKINGS : has
BOOKINGS ||--|| PAYMENTS : has
BOOKINGS ||--|| REVIEWS : receives