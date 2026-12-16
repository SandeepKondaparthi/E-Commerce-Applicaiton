package com.onestore.dto.request;

import com.onestore.entity.enums.PaymentMethod;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class OrderRequest {

    @NotNull(message = "Address ID is required")
    private Long addressId;

    @NotNull(message = "Payment method is required")
    private PaymentMethod paymentMethod;

    /** Optional UPI ID or card last-4 for simulation display */
    private String paymentReference;
}
