package com.foodbox.restaurant;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.NONE,
        properties = "eureka.client.enabled=false"
)
class DefaultProfileStartupTest {

    @Autowired
    private Environment environment;

    @Test
    void startsWithInMemoryDatabaseWithoutExternalServices() {
        assertEquals(
                "jdbc:h2:mem:restaurantdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE",
                environment.getRequiredProperty("spring.datasource.url")
        );
        assertEquals("false", environment.getRequiredProperty("spring.flyway.enabled"));
    }
}
