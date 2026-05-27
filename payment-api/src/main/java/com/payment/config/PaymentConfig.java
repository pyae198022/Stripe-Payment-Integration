package com.payment.config;

import java.util.Arrays;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import com.stripe.Stripe;

@Configuration
public class PaymentConfig {

	public PaymentConfig(@Value("${stripe.secret.key}") String stripeSecretKey) {
		Stripe.apiKey = stripeSecretKey;
	}

	@Bean
	public WebMvcConfigurer webMvcConfigurer(@Value("${app.frontend.url:http://localhost:3000}") String frontedUrl) {
		String[] origins = Arrays.stream(frontedUrl.split(",")).map(String::trim).toArray(String[]::new);

		return new WebMvcConfigurer() {
			@Override
			public void addCorsMappings(CorsRegistry registry) {
				registry.addMapping("/**")
						.allowedHeaders("*")
						.allowedOrigins(origins)
						.allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
						.allowCredentials(true);
			}
		};
	}

}
