package com.pharmacy.server.service;

// Signals a duplicate selling-type label so the API can return HTTP 409.
public class SellingUnitConflictException extends RuntimeException {

    public SellingUnitConflictException(String message) {
        super(message);
    }
}
