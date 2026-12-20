
package com.pharmacy.server.entity;

// Defines the types of stock movements supported by the pharmacy system.
// This public enum can be used by services and other Java classes.
public enum MovementType {

    // Records a manual stock quantity correction.
    ADJUSTMENT,

    // Records stock removed because it has expired.
    EXPIRED_WRITE_OFF,

    // Records new stock received from a purchase.
    PURCHASE_IN,

    // Records stock returned to the pharmacy.
    RETURN,

    // Records stock removed after a sale.
    SALE_OUT
}
