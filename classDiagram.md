classDiagram

class User {
  +int id
  +string name
  +string email
  +string password
  +string role
  +login()
  +logout()
}

class Renter {
  +bookProduct()
  +leaveReview()
}

class Owner {
  +addProduct()
  +approveBooking()
  +rejectBooking()
}

class Admin {
  +suspendUser()
  +removeProduct()
}

class Product {
  +int id
  +string title
  +string description
  +float pricePerDay
  +string category
  +checkAvailability()
  +updateDetails()
}

class Booking {
  +int id
  +date startDate
  +date endDate
  +float totalPrice
  +string status
  +calculateTotal()
  +updateStatus()
}

class Payment {
  +int id
  +float amount
  +string status
  +processPayment()
}

class Review {
  +int id
  +int rating
  +string comment
}

User <|-- Renter
User <|-- Owner
User <|-- Admin

Owner "1" --> "many" Product
Renter "1" --> "many" Booking
Product "1" --> "many" Booking
Booking "1" --> "1" Payment
Booking "1" --> "1" Review