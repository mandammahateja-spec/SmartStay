package com.smartstay.common.exception;

public class SmartStayException extends RuntimeException {
    public SmartStayException(String message) {
        super(message);
    }

    public SmartStayException(String message, Throwable cause) {
        super(message, cause);
    }
}
