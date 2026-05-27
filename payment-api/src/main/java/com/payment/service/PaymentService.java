package com.payment.service;

import org.springframework.stereotype.Service;

import com.payment.model.dto.PaymentRequest;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;

@Service
public class PaymentService {

	public PaymentIntent createPayment(PaymentRequest paymentRequest) throws Exception {
		
		var params = PaymentIntentCreateParams.builder()
				.setAmount(paymentRequest.getAmount())
				.setCurrency(paymentRequest.getCurrency())
				.setDescription(paymentRequest.getDescription())
				.setAutomaticPaymentMethods(
                        PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                                .setEnabled(true)
                                .build()).build();
				
		return PaymentIntent.create(params);
	}

}
