package com.smartstay.booking;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.Getter;
import lombok.Setter;

@Embeddable
@Getter
@Setter
public class BookingCustomizations {
    @Column(name = "extra_bed")
    private boolean extraBed = false;

    private boolean breakfast = false;

    @Column(name = "airport_pickup")
    private boolean airportPickup = false;

    @Column(name = "late_checkout")
    private boolean lateCheckout = false;

    @Column(name = "room_decoration")
    private boolean roomDecoration = false;
}
