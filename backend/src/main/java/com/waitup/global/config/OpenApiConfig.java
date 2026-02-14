package com.waitup.global.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Value("${server.port:8080}")
    private int serverPort;

    @Bean
    public OpenAPI waitUpOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("WaitUp API")
                        .description("WaitUp 대기열/예약 서비스 백엔드 API")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("WaitUp")
                                .url("https://waitup.com")))
                .servers(List.of(
                        new Server()
                                .url("http://localhost:" + serverPort)
                                .description("로컬 개발 서버")
                ));
    }
}
