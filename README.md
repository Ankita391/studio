Event-Driven E-Commerce Order Pipeline

Name => OrderFlow

OVERVIEW

This project represents an event-driven e-commerce system designed to handle the complete lifecycle of an order in a distributed and scalable way.
It is built using Node.js, Express, MongoDB, and React, following a microservices-based architecture where each service is responsible for a specific part of the process — order creation, inventory management, payment processing, and shipping.

The system focuses on asynchronous communication between services and ensures reliability, fault tolerance, and real-time updates.
The React dashboard provides a clear visualization of the order’s journey and current status.


FEATURES 

Event-driven workflow: Each service emits and listens for events, ensuring loose coupling and independent scalability.

Service separation: Order, Inventory, Payment, and Shipping services run independently and communicate through event flow.

State persistence: MongoDB stores both the current state of each order and the complete event history for traceability.

Failure handling: Built-in retry logic and compensation mechanisms ensure that failed processes can be recovered gracefully.

Secure APIs: Admin and status routes are protected with JWT authentication for safe access and control.

Real-time tracking: The React dashboard displays every order’s progress live, including any failed or completed steps.

Structured logging: Each service maintains structured logs for better debugging and monitoring.



TECH STACK 

Backend: Node.js and Express are used for building modular microservices, handling events, and managing API endpoints.

Frontend: React is used to create a dashboard that visualizes live order updates using WebSockets or server-sent events.

Database: MongoDB stores order data, event history, and status changes, ensuring persistence and auditability.

Authentication: JWT (JSON Web Token) is implemented for securing admin-level routes and dashboards.

Containerization: Docker Compose is used for running all services together in a local environment.



USAGE 

A user places an order through the Order Service.

The Inventory Service checks and reserves stock for that order.

The Payment Service processes the payment and confirms the transaction.

The Shipping Service completes the process by marking the order as shipped.

Throughout the process, each service emits events that are logged in MongoDB and reflected in the React dashboard.

The dashboard updates in real-time, allowing the admin to view order status and retry or compensate failed steps if needed.


