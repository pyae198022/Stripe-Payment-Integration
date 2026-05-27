package com.payment.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class PaymentResponse {
	
	private String id;
	private String clientSecret;
	private String currency;
	private long amount;
	private String status;
}
