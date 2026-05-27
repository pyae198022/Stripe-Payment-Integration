package com.payment.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.payment.model.dto.PaymentRequest;
import com.payment.model.dto.PaymentResponse;
import com.payment.service.PaymentService;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/api/payments")
@AllArgsConstructor
public class PaymentController {

	private final PaymentService paymentService;

	@PostMapping("create")
	public ResponseEntity<PaymentResponse> processPayment(@RequestBody PaymentRequest paymentRequest) {
		try {

			var newPayment = paymentService.createPayment(paymentRequest);

			var response = new PaymentResponse(
					newPayment.getId(),
					newPayment.getClientSecret(),
					newPayment.getCurrency(),
					newPayment.getAmount(),
					newPayment.getStatus());

			return ResponseEntity.ok(response);
		} catch (Exception e) {
			return ResponseEntity.internalServerError().build();
		}
	}
}
