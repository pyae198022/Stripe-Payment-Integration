package com.payment.model.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PaymentRequest {

	@NotNull
	private long amount;
	@NotNull
	private String currency;
	@NotNull
	private String description;
}
