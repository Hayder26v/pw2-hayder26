package edu.ucaldas.backend.config;

import edu.ucaldas.backend.entity.Application;
import edu.ucaldas.backend.repository.ApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ApplicationRepository applicationRepository;

    @Override
    public void run(String... args) throws Exception {
        if (applicationRepository.count() == 0) {
            List<String> defaultApps = Arrays.asList(
                "WhatsApp",
                "YouTube",
                "Facebook",
                "Instagram",
                "Spotify",
                "Netflix"
            );

            for (String appName : defaultApps) {
                applicationRepository.save(Application.builder().name(appName).build());
            }
            System.out.println("Default applications seeded successfully into the database.");
        }
    }
}
