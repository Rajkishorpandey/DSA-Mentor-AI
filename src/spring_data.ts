export interface JavaFile {
  name: string;
  path: string;
  language: string;
  description: string;
  code: string;
}

export const SPRING_BOOT_DOCS: JavaFile[] = [
  {
    name: "pom.xml",
    path: "backend-api/pom.xml",
    language: "xml",
    description: "Maven project build descriptor declaring Spring Boot 3.x, Java 21, Spring Security, JWT, Lombok, MySQL Connector, and Swagger OpenAPI.",
    code: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.4</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>

    <groupId>com.dsamentor</groupId>
    <artifactId>backend-api</artifactId>
    <version>1.0.0-SNAPSHOT</version>
    <name>dsa-mentor-backend</name>
    <description>Enterprise Spring Boot REST API for DSA Mentor AI Workspace</description>

    <properties>
        <java.version>21</java.version>
        <jjwt.version>0.12.5</jjwt.version>
        <springdoc.version>2.5.0</springdoc.version>
    </properties>

    <dependencies>
        <!-- Spring Boot Starters -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-websocket</artifactId>
        </dependency>

        <!-- Database Driver -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- Java Project Lombok (Code Generation Tool) -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- Swagger/OpenAPI 3 UI Documentation -->
        <dependency>
            <groupId>org.springdoc</groupId>
            <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
            <version>\${springdoc.version}</version>
        </dependency>

        <!-- JSON Web Token (JWT) Dependencies -->
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>\${jjwt.version}</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>\${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>\${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>

        <!-- DevTools for Hot-Swapping -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-devtools</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>

        <!-- Spring Boot Starter Test suite -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.security</groupId>
            <artifactId>spring-security-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>
        </plugins>
    </build>
</project>`
  },
  {
    name: "application.properties",
    path: "backend-api/src/main/resources/application.properties",
    language: "properties",
    description: "Defines the application properties, driver configurations, JPA settings, JWT variables, and file limits.",
    code: `# =======================================================
# APPLICATION HARDWARE BINDINGS
# =======================================================
server.port=8080
server.servlet.context-path=/api/v1

# =======================================================
# PERSISTENCE CONFIGURATION: MYSQL 8.0+ / INNODB
# =======================================================
spring.datasource.url=jdbc:mysql://\${DB_HOST:localhost}:\${DB_PORT:3306}/\${DB_NAME:dsa_mentor_db}?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=\${DB_USER:root}
spring.datasource.password=\${DB_PASS:admin123}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate parameters properties
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.open-in-view=false

# =======================================================
# SECURITY RULES & JWT PROPERTIES
# =======================================================
# Signing key (HMAC-SHA256 required, base64-encoded, minimum 256-bit strength)
app.jwt.secret=cb3086eb8c15814571ae813c9c9b5f89eb8c15814571ae813c9c9b5f89eb8c158
app.jwt.expiration-ms=86400000

# =======================================================
# SWAGGER / SPRINGDOC OPENAPI AUTO-CONFIGS
# =======================================================
springdoc.api-docs.path=/v3/api-docs
springdoc.swagger-ui.path=/swagger-ui.html
springdoc.swagger-ui.operationsSorter=alpha
springdoc.swagger-ui.tagsSorter=alpha

# =======================================================
# TOMCAT / FILE UPLOAD CONSTRAINT CONTROL
# =======================================================
spring.servlet.multipart.max-file-size=5MB
spring.servlet.multipart.max-request-size=5MB`
  },
  {
    name: "DsaMentorApplication.java",
    path: "backend-api/src/main/java/com/dsamentor/DsaMentorApplication.java",
    language: "java",
    description: "Main Spring Boot bootstrap configuration class with @SpringBootApplication annotation.",
    code: `package com.dsamentor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.transaction.annotation.EnableTransactionManagement;

/**
 * Main application class responsible for bootstrapping the Spring Boot JVM Container.
 * Activates auto-configuration, classpath component scanning, and transactional management.
 */
@SpringBootApplication
@EnableTransactionManagement
public class DsaMentorApplication {

    public static void main(String[] args) {
        SpringApplication.run(DsaMentorApplication.class, args);
    }
}`
  },
  {
    name: "SecurityConfig.java",
    path: "backend-api/src/main/java/com/dsamentor/security/SecurityConfig.java",
    language: "java",
    description: "Web Security filter chain configuration implementing stateless JWT guards, password hash beans, and CORS filters.",
    code: `package com.dsamentor.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final CustomUserDetailsService userDetailsService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Allow public swagger and auth endpoints
                .requestMatchers("/api/v1/auth/**").permitAll()
                .requestMatchers("/v3/api-docs/**", "/swagger-ui/**", "/swagger-ui.html").permitAll()
                .requestMatchers("/api/v1/health").permitAll()
                // All other business APIs require authentication
                .anyRequest().authenticated()
            )
            .userDetailsService(userDetailsService)
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("*")); // Override in production with specific domains
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Cache-Control"));
        configuration.setExposedHeaders(List.of("Authorization"));
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}`
  },
  {
    name: "JwtAuthenticationFilter.java",
    path: "backend-api/src/main/java/com/dsamentor/security/JwtAuthenticationFilter.java",
    language: "java",
    description: "Extracts Bearer Token from HTTP Headers, validates signature, and registers authenticated request principals into SecurityContext.",
    code: `package com.dsamentor.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtTokenProvider tokenProvider;
    private final CustomUserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {
        try {
            String jwt = getJwtFromRequest(request);

            if (StringUtils.hasText(jwt) && tokenProvider.validateToken(jwt)) {
                String username = tokenProvider.getUsernameFromJWT(jwt);

                UserDetails userDetails = userDetailsService.loadUserByUsername(username);
                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities()
                );
                authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authentication);
            }
        } catch (Exception ex) {
            logger.error("Could not set user authentication in security context", ex);
        }

        filterChain.doFilter(request, response);
    }

    private String getJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }
}`
  },
  {
    name: "JwtTokenProvider.java",
    path: "backend-api/src/main/java/com/dsamentor/security/JwtTokenProvider.java",
    language: "java",
    description: "Manages JWT Generation, Claims extraction, and HMAC signature validations using Security properties keys.",
    code: `package com.dsamentor.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtTokenProvider {

    private static final Logger logger = LoggerFactory.LoggerFactory.class;

    private final SecretKey key;
    private final long jwtExpirationInMs;

    public JwtTokenProvider(
            @Value("\${app.jwt.secret}") String jwtSecret,
            @Value("\${app.jwt.expiration-ms}") long jwtExpirationInMs
    ) {
        this.key = Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
        this.jwtExpirationInMs = jwtExpirationInMs;
    }

    public String generateToken(Authentication authentication) {
        UserDetails userPrincipal = (UserDetails) authentication.getPrincipal();
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationInMs);

        return Jwts.builder()
                .subject(userPrincipal.getUsername())
                .issuedAt(new Date())
                .expiration(expiryDate)
                .signWith(key)
                .compact();
    }

    public String getUsernameFromJWT(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        return claims.getSubject();
    }

    public boolean validateToken(String authToken) {
        try {
            Jwts.parser().verifyWith(key).build().parseSignedClaims(authToken);
            return true;
        } catch (SignatureException ex) {
            logger.error("Invalid JWT signature");
        } catch (MalformedJwtException ex) {
            logger.error("Invalid JWT token");
        } catch (ExpiredJwtException ex) {
            logger.error("Expired JWT token");
        } catch (UnsupportedJwtException ex) {
            logger.error("Unsupported JWT token");
        } catch (IllegalArgumentException ex) {
            logger.error("JWT claims string is empty.");
        }
        return false;
    }
}`
  },
  {
    name: "SwaggerConfig.java",
    path: "backend-api/src/main/java/com/dsamentor/config/SwaggerConfig.java",
    language: "java",
    description: "Configures OpenAPI 3 layout specs and JWT authentication scheme definitions mapping active annotations filters.",
    code: `package com.dsamentor.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        final String securitySchemeName = "bearerAuth";
        return new OpenAPI()
                .info(new Info()
                        .title("DSA Mentor AI - API Gateway")
                        .version("1.0.0")
                        .description("REST API Gateway detailing student portfolios dynamic paths, algorithmic submissions execution and LLM active feedback mechanisms.")
                        .contact(new Contact()
                                .name("Architectural Support")
                                .email("architecture@dsamentor.ai")
                        )
                )
                .addSecurityItem(new SecurityRequirement().addList(securitySchemeName))
                .components(new Components()
                        .addSecuritySchemes(securitySchemeName, new SecurityScheme()
                                .name(securitySchemeName)
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")
                                .description("Submit raw credentials via HTTP authenticate token to obtain JWT bearer string. Prefix header value with \\"Bearer \\".")
                        )
                );
    }
}`
  },
  {
    name: "CustomUserDetailsService.java",
    path: "backend-api/src/main/java/com/dsamentor/security/CustomUserDetailsService.java",
    language: "java",
    description: "Bridges user database fields to standard Spring active Security user details records.",
    code: `package com.dsamentor.security;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

/**
 * Service loading authenticated records from target MySQL tables.
 * Employs a quick-fail look pattern.
 */
@Service
public class CustomUserDetailsService implements UserDetailsService {

    // Note: Inject real UserRepository once JPA models are introduced.
    // Present mockup simulates database lookup for security context setup.
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        if ("alice_coder".equalsIgnoreCase(username)) {
            return new User(
                    "alice_coder",
                    "$2a$10$R9hkaXupmOnJ49bK8AIdMebB4.D3Bq5rRndO6f2zR9H.B3sN7O/rS", // Encoded Bcrypt string
                    Collections.singletonList(new SimpleGrantedAuthority("ROLE_STUDENT"))
            );
        } else if ("dmitry_algo".equalsIgnoreCase(username)) {
            return new User(
                    "dmitry_algo",
                    "$2a$10$X8f2O4pL9qKsDeR3wFvU8eH1eJ2o3n4m5y6z7x8a9b1c2d3e4f5g6",
                    Collections.singletonList(new SimpleGrantedAuthority("ROLE_MENTOR"))
            );
        } else if ("admin_operations".equalsIgnoreCase(username)) {
            return new User(
                    "admin_operations",
                    "$2a$10$Z3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c",
                    Collections.singletonList(new SimpleGrantedAuthority("ROLE_ADMIN"))
            );
        }
        
        throw new UsernameNotFoundException("User not registered in database: " + username);
    }
}`
  },
  {
    name: "User.java",
    path: "backend-api/src/main/java/com/dsamentor/model/User.java",
    language: "java",
    description: "Core authentication and identity record mapping standard student database roles.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Core customer and authentication identity record mapped to InnoDB "users" relational table.
 */
@Entity
@Table(name = "users", uniqueConstraints = {
    @UniqueConstraint(columnNames = "username"),
    @UniqueConstraint(columnNames = "email")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"passwordHash", "progress", "submissions", "roadmaps", "mockInterviews"})
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(min = 3, max = 50)
    @Column(nullable = false, length = 50, unique = true)
    private String username;

    @NotBlank
    @Email
    @Size(max = 100)
    @Column(nullable = false, length = 100, unique = true)
    private String email;

    @NotBlank
    @Size(max = 255)
    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, columnDefinition = "ENUM('STUDENT', 'ADMIN', 'MENTOR') DEFAULT 'STUDENT'")
    @Builder.Default
    private Role role = Role.STUDENT;

    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private UserProgress progress;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Submission> submissions = new ArrayList<>();

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Roadmap> roadmaps = new ArrayList<>();

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<MockInterview> mockInterviews = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public enum Role {
        STUDENT, ADMIN, MENTOR
    }
}`
  },
  {
    name: "Topic.java",
    path: "backend-api/src/main/java/com/dsamentor/model/Topic.java",
    language: "java",
    description: "Algorithmic topic divisions orchestrating questions pools.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

/**
 * Denotes a primary domain concept branch mapping questions sequentially.
 */
@Entity
@Table(name = "topics")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "questions")
public class Topic {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String name;

    @Size(max = 255)
    @Column(length = 255)
    private String description;

    @OneToMany(mappedBy = "topic", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Question> questions = new ArrayList<>();
}`
  },
  {
    name: "Question.java",
    path: "backend-api/src/main/java/com/dsamentor/model/Question.java",
    language: "java",
    description: "DSA Exercises holding descriptions, difficult tiers, categories and configurations.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

/**
 * DSA Exercise blueprints detailing problem scope, boilerplate presets, and test limits.
 */
@Entity
@Table(name = "questions", uniqueConstraints = {
    @UniqueConstraint(columnNames = "slug")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"boilerplateTemplates", "testCasesJson", "submissions", "roadmapSteps"})
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String title;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150, unique = true)
    private String slug;

    @NotBlank
    @Lob
    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private Difficulty difficulty;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id")
    private Topic topic;

    @Min(50)
    @Max(10000)
    @Column(name = "time_limit_ms")
    @Builder.Default
    private Integer timeLimitMs = 1000;

    @Min(16)
    @Max(1024)
    @Column(name = "memory_limit_mb")
    @Builder.Default
    private Integer memoryLimitMb = 256;

    @NotBlank
    @Lob
    @Column(name = "boilerplate_templates", nullable = false, columnDefinition = "TEXT")
    private String boilerplateTemplates;

    @NotBlank
    @Lob
    @Column(name = "test_cases_json", nullable = false, columnDefinition = "TEXT")
    private String testCasesJson;

    @OneToMany(mappedBy = "question", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Submission> submissions = new ArrayList<>();

    @OneToMany(mappedBy = "question", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<RoadmapStep> roadmapSteps = new ArrayList<>();

    public enum Difficulty {
        EASY, MEDIUM, HARD
    }
}`
  },
  {
    name: "Submission.java",
    path: "backend-api/src/main/java/com/dsamentor/model/Submission.java",
    language: "java",
    description: "Evaluated student submissions complete with sandbox timers, error lists, and AI reports.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

/**
 * Individual algorithmic compiler runs containing sandbox stats, and AI evaluations.
 */
@Entity
@Table(name = "submissions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Submission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @NotBlank
    @Lob
    @Column(name = "code_snippet", nullable = false, columnDefinition = "TEXT")
    private String codeSnippet;

    @NotBlank
    @Size(max = 20)
    @Column(nullable = false, length = 20)
    private String language;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private SubmissionStatus status;

    @Column(name = "execution_time_ms")
    @Builder.Default
    private Integer executionTimeMs = 0;

    @NotNull
    @Column(name = "passed_cases", nullable = false)
    private Integer passedCases;

    @NotNull
    @Column(name = "total_cases", nullable = false)
    private Integer totalCases;

    @Lob
    @Column(name = "ai_feedback_json", columnDefinition = "TEXT")
    private String aiFeedbackJson;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public enum SubmissionStatus {
        ACCEPTED, WRONG_ANSWER, TIME_LIMIT_EXCEEDED, COMPILE_ERROR, RUNTIME_ERROR
    }
}`
  },
  {
    name: "UserProgress.java",
    path: "backend-api/src/main/java/com/dsamentor/model/UserProgress.java",
    language: "java",
    description: "Holds biographical target goals, score streaks, and aggregate category confidence matrices.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

/**
 * Tracks daily work counts, category weights, and recommended focus paths.
 */
@Entity
@Table(name = "user_progress")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "user")
public class UserProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "target_company", length = 100)
    private String targetCompany;

    @Enumerated(EnumType.STRING)
    @Column(name = "skill_level", length = 20)
    @Builder.Default
    private SkillLevel skillLevel = SkillLevel.BEGINNER;

    @Column(name = "streak_count")
    @Builder.Default
    private int streakCount = 0;

    @Column(name = "max_streak")
    @Builder.Default
    private int maxStreak = 0;

    @Column(name = "experience_points")
    @Builder.Default
    private int experiencePoints = 0;

    @Lob
    @Column(name = "category_confidence_json", nullable = false, columnDefinition = "TEXT")
    private String categoryConfidenceJson;

    @Column(name = "frequent_logical_errors", length = 255)
    private String frequentLogicalErrors;

    @Column(name = "recommended_action_point", length = 255)
    private String recommendedActionPoint;

    @UpdateTimestamp
    @Column(name = "last_updated_at", nullable = false)
    private LocalDateTime lastUpdatedAt;

    public enum SkillLevel {
        BEGINNER, INTERMEDIATE, ADVANCED
    }
}`
  },
  {
    name: "MockInterview.java",
    path: "backend-api/src/main/java/com/dsamentor/model/MockInterview.java",
    language: "java",
    description: "Details target simulated peer chats reviewing structured algorithmic responses.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Represents custom simulated chat sessions reviewing target performance metrics.
 */
@Entity
@Table(name = "mock_interviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MockInterview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String title;

    @NotNull
    @Column(name = "scheduled_at", nullable = false)
    private LocalDateTime scheduledAt;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private InterviewStatus status = InterviewStatus.SCHEDULED;

    @Column(name = "duration_minutes")
    private Integer durationMinutes;

    @Lob
    @Column(name = "ai_feedback_json", columnDefinition = "TEXT")
    private String aiFeedbackJson;

    @Column(name = "score_percentage")
    private Integer scorePercentage;

    public enum InterviewStatus {
        SCHEDULED, COMPLETED, CANCELLED
    }
}`
  },
  {
    name: "Roadmap.java",
    path: "backend-api/src/main/java/com/dsamentor/model/Roadmap.java",
    language: "java",
    description: "Configures curriculum routes generated customized by active LLM components.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * High-Level curriculum maps tailored dynamically by the LLM component.
 */
@Entity
@Table(name = "roadmaps")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = "steps")
public class Roadmap {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String title;

    @NotBlank
    @Column(name = "focus_category", nullable = false, length = 50)
    private String focusCategory;

    @Column(name = "total_milestones")
    private int totalMilestones;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private boolean isActive = true;

    @OneToMany(mappedBy = "roadmap", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("stepOrder ASC")
    @Builder.Default
    private List<RoadmapStep> steps = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}`
  },
  {
    name: "RoadmapStep.java",
    path: "backend-api/src/main/java/com/dsamentor/model/RoadmapStep.java",
    language: "java",
    description: "Milestone nodes mapped sequentially detailing progress access rules and hints.",
    code: `package com.dsamentor.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

/**
 * Chronological sequence milestones linked to individual exercises.
 */
@Entity
@Table(name = "roadmap_steps")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString(exclude = {"roadmap", "question"})
public class RoadmapStep {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "roadmap_id", nullable = false)
    private Roadmap roadmap;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @NotNull
    @Column(name = "step_order", nullable = false)
    private Integer stepOrder;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private StepStatus status = StepStatus.LOCKED;

    @Size(max = 255)
    @Column(name = "ai_justification", length = 255)
    private String aiJustification;

    public enum StepStatus {
        LOCKED, AVAILABLE, COMPLETED
    }
}`
  },
  {
    name: "UserRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/UserRepository.java",
    language: "java",
    description: "Database operations interface for the User entity, covering optional retrievals, exists checks, and active role filtering.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Core student identity management queries supporting authentication verification streams.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    @Query("SELECT u FROM User u WHERE u.role = :role")
    Page<User> findAllByRole(@Param("role") User.Role role, Pageable pageable);
}`
  },
  {
    name: "TopicRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/TopicRepository.java",
    language: "java",
    description: "Access layer for algorithmic curriculum topics supporting containing searches.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.Topic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository tracking primary categories (e.g., Dynamic Programming, Trees, Graphs) filtering problem sets.
 */
@Repository
public interface TopicRepository extends JpaRepository<Topic, Long> {

    List<Topic> findByNameContainingIgnoreCase(String name);
}`
  },
  {
    name: "QuestionRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/QuestionRepository.java",
    language: "java",
    description: "Repository query layer for DSA exercises, with paginated filtering across topics, difficulty levels, and search strings.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.Question;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Database operations provider retrieving system problem specifications.
 */
@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {

    Optional<Question> findBySlug(String slug);

    Page<Question> findByDifficulty(Question.Difficulty difficulty, Pageable pageable);

    @Query("SELECT q FROM Question q WHERE q.topic.id = :topicId")
    Page<Question> findByTopicId(@Param("topicId") Long topicId, Pageable pageable);

    @Query("SELECT q FROM Question q WHERE " +
           "LOWER(q.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(q.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Question> searchByKeyword(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT q FROM Question q JOIN q.topic t WHERE " +
           "(:difficulty IS NULL OR q.difficulty = :difficulty) AND " +
           "(:topicId IS NULL OR t.id = :topicId)")
    Page<Question> filterQuestions(
            @Param("difficulty") Question.Difficulty difficulty,
            @Param("topicId") Long topicId,
            Pageable pageable
    );
}`
  },
  {
    name: "SubmissionRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/SubmissionRepository.java",
    language: "java",
    description: "Database queries for student algorithmic submissions, supporting pagination, score aggregates, and statistics.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.Submission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Sandboxed code compiler results tracker supporting student submission counts.
 */
@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {

    Page<Submission> findByUserId(Long userId, Pageable pageable);

    @Query("SELECT s FROM Submission s WHERE s.user.id = :userId AND s.question.id = :questionId ORDER BY s.createdAt DESC")
    List<Submission> findRecentUserSubmissionsForQuestion(
            @Param("userId") Long userId,
            @Param("questionId") Long questionId
    );

    @Query("SELECT COUNT(s) FROM Submission s WHERE s.user.id = :userId AND s.status = :status")
    long countByUserIdAndStatus(@Param("userId") Long userId, @Param("status") Submission.SubmissionStatus status);

    @Query("SELECT COUNT(DISTINCT s.question.id) FROM Submission s WHERE s.user.id = :userId AND s.status = 'ACCEPTED'")
    long countSolvedQuestionsByUserId(@Param("userId") Long userId);
}`
  },
  {
    name: "UserProgressRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/UserProgressRepository.java",
    language: "java",
    description: "Spring data access layer tracking user learning milestones, active streaks, and leaderboard placements.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.UserProgress;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Database operations mapping daily activity checks, streaks, and experience boards.
 */
@Repository
public interface UserProgressRepository extends JpaRepository<UserProgress, Long> {

    Optional<UserProgress> findByUserId(Long userId);

    @Query("SELECT p FROM UserProgress p ORDER BY p.experiencePoints DESC")
    Page<UserProgress> findGlobalLeaderboard(Pageable pageable);

    @Query("SELECT p FROM UserProgress p WHERE p.streakCount > 0 ORDER BY p.streakCount DESC")
    Page<UserProgress> findStreakLeaderboard(Pageable pageable);
}`
  },
  {
    name: "MockInterviewRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/MockInterviewRepository.java",
    language: "java",
    description: "Database access layer scheduling and auditing details of interactive simulated recruiter interviews.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.MockInterview;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Handles target peer chats, reviewing performance metrics and feedback.
 */
@Repository
public interface MockInterviewRepository extends JpaRepository<MockInterview, Long> {

    Page<MockInterview> findByUserIdOrderByScheduledAtDesc(Long userId, Pageable pageable);

    List<MockInterview> findByUserIdAndStatus(Long userId, MockInterview.InterviewStatus status);

    @Query("SELECT m FROM MockInterview m WHERE m.scheduledAt BETWEEN :start AND :end")
    List<MockInterview> findInterviewsInTimeframe(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );

    @Query("SELECT AVG(m.scorePercentage) FROM MockInterview m WHERE m.user.id = :userId AND m.status = 'COMPLETED'")
    Double getAverageScoreForUser(@Param("userId") Long userId);
}`
  },
  {
    name: "RoadmapRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/RoadmapRepository.java",
    language: "java",
    description: "Spring Data access for customized roadmap structures generated dynamically by modern generative LLMs.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.Roadmap;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Access interface managing student dynamic syllabus milestones.
 */
@Repository
public interface RoadmapRepository extends JpaRepository<Roadmap, Long> {

    Page<Roadmap> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);

    Optional<Roadmap> findByUserIdAndIsActiveTrue(Long userId);

    @Modifying
    @Query("UPDATE Roadmap r SET r.isActive = false WHERE r.user.id = :userId")
    void deactivateAllRoadmapsForUser(@Param("userId") Long userId);
}`
  },
  {
    name: "RoadmapStepRepository.java",
    path: "backend-api/src/main/java/com/dsamentor/repository/RoadmapStepRepository.java",
    language: "java",
    description: "Repository query interface coordinating progress milestones sequence chains.",
    code: `package com.dsamentor.repository;

import com.dsamentor.model.RoadmapStep;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Database operations validating sequence unlocks for specific dynamic roadmap steps.
 */
@Repository
public interface RoadmapStepRepository extends JpaRepository<RoadmapStep, Long> {

    List<RoadmapStep> findByRoadmapIdOrderByStepOrderAsc(Long roadmapId);

    @Query("SELECT rs FROM RoadmapStep rs WHERE rs.roadmap.id = :roadmapId AND rs.status = :status ORDER BY rs.stepOrder ASC")
    List<RoadmapStep> findStepsByStatus(
            @Param("roadmapId") Long roadmapId,
            @Param("status") RoadmapStep.StepStatus status
    );

    @Query("SELECT COUNT(rs) FROM RoadmapStep rs WHERE rs.roadmap.id = :roadmapId AND rs.status = 'COMPLETED'")
    long countCompletedStepsByRoadmapId(@Param("roadmapId") Long roadmapId);
}`
  },
  {
    name: "UserResponseDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/UserResponseDto.java",
    language: "java",
    description: "Enterprise view representation detailing user credentials, active roles, progress counters and metrics securely.",
    code: `package com.dsamentor.dto;

import com.dsamentor.model.User;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Clean data transfer representation displaying user variables without password hashes.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponseDto {
    private Long id;
    private String username;
    private String email;
    private User.Role role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static UserResponseDto fromEntity(User user) {
        if (user == null) return null;
        return UserResponseDto.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}`
  },
  {
    name: "UserUpdateDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/UserUpdateDto.java",
    language: "java",
    description: "Input validator binding incoming payload parameters to update registered user profiles.",
    code: `package com.dsamentor.dto;

import com.dsamentor.model.User;
import jakarta.validation.constraints.*;
import lombok.*;

/**
 * Defines constraint validation rules for updating registered user profile settings.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserUpdateDto {

    @Email(message = "Please provide a valid email format")
    @Size(max = 100, message = "Email cannot exceed 100 characters")
    private String email;

    @Size(min = 6, max = 50, message = "Password must be between 6 and 50 characters")
    private String password;

    private User.Role role;
}`
  },
  {
    name: "ResourceNotFoundException.java",
    path: "backend-api/src/main/java/com/dsamentor/exception/ResourceNotFoundException.java",
    language: "java",
    description: "Custom runtime exception resulting in stateless REST HTTP 404 responses.",
    code: `package com.dsamentor.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Thrown whenever a requested database entity cannot be retrieved by its unique identifiers.
 */
@ResponseStatus(HttpStatus.NOT_FOUND)
public class ResourceNotFoundException extends RuntimeException {
    
    public ResourceNotFoundException(String resourceName, String fieldName, Object fieldValue) {
        super(String.format("%s not found with %s: '%s'", resourceName, fieldName, fieldValue));
    }
}`
  },
  {
    name: "GlobalExceptionHandler.java",
    path: "backend-api/src/main/java/com/dsamentor/exception/GlobalExceptionHandler.java",
    language: "java",
    description: "Centralized spring controller advice intercepting application exceptions, converting them into standardized JSON error formats.",
    code: `package com.dsamentor.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Intercepts controller layers translating stack traces into meaningful, clean JSON messages.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorDetails> handleResourceNotFoundException(ResourceNotFoundException exception, WebRequest webRequest) {
        ErrorDetails errorDetails = new ErrorDetails(
                LocalDateTime.now(),
                exception.getMessage(),
                webRequest.getDescription(false)
        );
        return new ResponseEntity<>(errorDetails, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorDetails> handleGlobalException(Exception exception, WebRequest webRequest) {
        ErrorDetails errorDetails = new ErrorDetails(
                LocalDateTime.now(),
                exception.getMessage(),
                webRequest.getDescription(false)
        );
        return new ResponseEntity<>(errorDetails, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @Getter
    @Setter
    @AllArgsConstructor
    public static class ErrorDetails {
        private LocalDateTime timestamp;
        private String message;
        private String details;
    }
}`
  },
  {
    name: "UserService.java",
    path: "backend-api/src/main/java/com/dsamentor/service/UserService.java",
    language: "java",
    description: "Service contract detailing core student operations including pagination filters, profile updates, and removals.",
    code: `package com.dsamentor.service;

import com.dsamentor.dto.UserResponseDto;
import com.dsamentor.dto.UserUpdateDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * Decouples controller REST handlers from active transactional persistence queries.
 */
public interface UserService {

    Page<UserResponseDto> getAllUsers(Pageable pageable);

    UserResponseDto getUserById(Long id);

    UserResponseDto updateUser(Long id, UserUpdateDto updateDto);

    void deleteUser(Long id);
}`
  },
  {
    name: "UserServiceImpl.java",
    path: "backend-api/src/main/java/com/dsamentor/service/impl/UserServiceImpl.java",
    language: "java",
    description: "Core service implementation class managing user records, secure password updates, and clean transaction contexts.",
    code: `package com.dsamentor.service.impl;

import com.dsamentor.dto.UserResponseDto;
import com.dsamentor.dto.UserUpdateDto;
import com.dsamentor.exception.ResourceNotFoundException;
import com.dsamentor.model.User;
import com.dsamentor.repository.UserRepository;
import com.dsamentor.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Implements transaction boundaries and domain validation metrics across user operations.
 */
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional(readOnly = true)
    public Page<UserResponseDto> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(UserResponseDto::fromEntity);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDto getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        return UserResponseDto.fromEntity(user);
    }

    @Override
    @Transactional
    public UserResponseDto updateUser(Long id, UserUpdateDto updateDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));

        if (updateDto.getEmail() != null) {
            user.setEmail(updateDto.getEmail());
        }

        if (updateDto.getPassword() != null && !updateDto.getPassword().trim().isEmpty()) {
            user.setPasswordHash(passwordEncoder.encode(updateDto.getPassword()));
        }

        if (updateDto.getRole() != null) {
            user.setRole(updateDto.getRole());
        }

        User updatedUser = userRepository.save(user);
        return UserResponseDto.fromEntity(updatedUser);
    }

    @Override
    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        userRepository.delete(user);
    }
}`
  },
  {
    name: "UserController.java",
    path: "backend-api/src/main/java/com/dsamentor/controller/UserController.java",
    language: "java",
    description: "REST controller exposing endpoints to search, fetch, edit, and delete user profiles with validation guards.",
    code: `package com.dsamentor.controller;

import com.dsamentor.dto.UserResponseDto;
import com.dsamentor.dto.UserUpdateDto;
import com.dsamentor.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Directs REST mappings for /api/v1/users profiles. Secured behind roles-based access controls.
 */
@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
@Tag(name = "User Portfolio Management", description = "Endpoints facilitating retrieval, customization, and administration of student registries.")
public class UserController {

    private final UserService userService;

    @GetMapping
    @Operation(summary = "Paginate Coder Profiles", description = "Retrieve a chunked view size of user profiles. Accessible by administrative users.")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<UserResponseDto>> getAllUsers(
            @PageableDefault(size = 20, sort = "username") Pageable pageable
    ) {
        Page<UserResponseDto> users = userService.getAllUsers(pageable);
        return ResponseEntity.ok(users);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get Profile by Details ID", description = "Query detailed student profile values. Students or administrators only.")
    @PreAuthorize("hasRole('ADMIN') or principal.username == #id") // Sample logical pre-auth
    public ResponseEntity<UserResponseDto> getUserById(@PathVariable("id") Long id) {
        UserResponseDto user = userService.getUserById(id);
        return ResponseEntity.ok(user);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modify Registered Settings", description = "Alter fields such as email profiles or password fields with validation controls.")
    @PreAuthorize("hasRole('ADMIN') or principal.username == #id")
    public ResponseEntity<UserResponseDto> updateUser(
            @PathVariable("id") Long id,
            @Valid @RequestBody UserUpdateDto updateDto
    ) {
        UserResponseDto updatedUser = userService.updateUser(id, updateDto);
        return ResponseEntity.ok(updatedUser);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "De-register Profile", description = "Irreversibly wipe student credentials and histories from tables. ADMIN privilege enforced.")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteUser(@PathVariable("id") Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}`
  },
  {
    name: "QuestionRequestDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/QuestionRequestDto.java",
    language: "java",
    description: "Input validator binding incoming payload parameters to add or update algorithmic system exercises.",
    code: `package com.dsamentor.dto;

import com.dsamentor.model.Question;
import jakarta.validation.constraints.*;
import lombok.*;

/**
 * Validates request payload structures for adding and updating algorithm question definitions.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuestionRequestDto {

    @NotBlank(message = "Title cannot be blank")
    @Size(min = 3, max = 150, message = "Title must be between 3 and 150 characters")
    private String title;

    @NotBlank(message = "Slug cannot be blank")
    @Size(min = 3, max = 150, message = "Slug must be between 3 and 150 characters")
    @Pattern(regexp = "^[a-z0-9-]+$", message = "Slug must be lowercase alphanumeric with hyphens only")
    private String slug;

    @NotBlank(message = "Description cannot be blank")
    private String description;

    @NotNull(message = "Difficulty level must be specified")
    private Question.Difficulty difficulty;

    @NotNull(message = "Topic ID must be specified")
    private Long topicId;

    @Min(value = 50, message = "Time limit cannot be less than 50ms")
    @Max(value = 10000, message = "Time limit cannot exceed 10000ms")
    @Builder.Default
    private Integer timeLimitMs = 1000;

    @Min(value = 16, message = "Memory limit cannot be less than 16MB")
    @Max(value = 1024, message = "Memory limit cannot exceed 1024MB")
    @Builder.Default
    private Integer memoryLimitMb = 256;

    @NotBlank(message = "Boilerplate template maps cannot be empty")
    private String boilerplateTemplates;

    @NotBlank(message = "Test cases validation payload cannot be empty")
    private String testCasesJson;
}`
  },
  {
    name: "QuestionResponseDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/QuestionResponseDto.java",
    language: "java",
    description: "Secure detailed payload of exercises complete with execution metrics, boilerplate presets and category tags.",
    code: `package com.dsamentor.dto;

import com.dsamentor.model.Question;
import lombok.*;

/**
 * Clean data transfer representation displaying exercise properties without circular mapping.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuestionResponseDto {
    private Long id;
    private String title;
    private String slug;
    private String description;
    private Question.Difficulty difficulty;
    private Long topicId;
    private String topicName;
    private Integer timeLimitMs;
    private Integer memoryLimitMb;
    private String boilerplateTemplates;
    private String testCasesJson;

    public static QuestionResponseDto fromEntity(Question question) {
        if (question == null) return null;
        return QuestionResponseDto.builder()
                .id(question.getId())
                .title(question.getTitle())
                .slug(question.getSlug())
                .description(question.getDescription())
                .difficulty(question.getDifficulty())
                .topicId(question.getTopic() != null ? question.getTopic().getId() : null)
                .topicName(question.getTopic() != null ? question.getTopic().getName() : null)
                .timeLimitMs(question.getTimeLimitMs())
                .memoryLimitMb(question.getMemoryLimitMb())
                .boilerplateTemplates(question.getBoilerplateTemplates())
                .testCasesJson(question.getTestCasesJson())
                .build();
    }
}`
  },
  {
    name: "QuestionService.java",
    path: "backend-api/src/main/java/com/dsamentor/service/QuestionService.java",
    language: "java",
    description: "Service contract detailing exercise administration, searching indices, and difficulty/topic filters.",
    code: `package com.dsamentor.service;

import com.dsamentor.dto.QuestionRequestDto;
import com.dsamentor.dto.QuestionResponseDto;
import com.dsamentor.model.Question;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * Declares operational interfaces decoupling controllers from core SQL queries.
 */
public interface QuestionService {

    QuestionResponseDto createQuestion(QuestionRequestDto requestDto);

    QuestionResponseDto updateQuestion(Long id, QuestionRequestDto requestDto);

    void deleteQuestion(Long id);

    QuestionResponseDto getQuestionById(Long id);

    QuestionResponseDto getQuestionBySlug(String slug);

    Page<QuestionResponseDto> searchAndFilterQuestions(
            String keyword,
            Question.Difficulty difficulty,
            Long topicId,
            Pageable pageable
    );
}`
  },
  {
    name: "QuestionServiceImpl.java",
    path: "backend-api/src/main/java/com/dsamentor/service/impl/QuestionServiceImpl.java",
    language: "java",
    description: "Business logic layer managing topic verification locks, secure updates, and query builds.",
    code: `package com.dsamentor.service.impl;

import com.dsamentor.dto.QuestionRequestDto;
import com.dsamentor.dto.QuestionResponseDto;
import com.dsamentor.exception.ResourceNotFoundException;
import com.dsamentor.model.Question;
import com.dsamentor.model.Topic;
import com.dsamentor.repository.QuestionRepository;
import com.dsamentor.repository.TopicRepository;
import com.dsamentor.service.QuestionService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Handles validation rules, transactional envelopes, and persistence mappings for DSA exercises.
 */
@Service
@RequiredArgsConstructor
public class QuestionServiceImpl implements QuestionService {

    private final QuestionRepository questionRepository;
    private final TopicRepository topicRepository;

    @Override
    @Transactional
    public QuestionResponseDto createQuestion(QuestionRequestDto requestDto) {
        if (questionRepository.findBySlug(requestDto.getSlug()).isPresent()) {
            throw new IllegalArgumentException("Question with slug '" + requestDto.getSlug() + "' already exists");
        }

        Topic topic = topicRepository.findById(requestDto.getTopicId())
                .orElseThrow(() -> new ResourceNotFoundException("Topic", "id", requestDto.getTopicId()));

        Question question = Question.builder()
                .title(requestDto.getTitle())
                .slug(requestDto.getSlug())
                .description(requestDto.getDescription())
                .difficulty(requestDto.getDifficulty())
                .topic(topic)
                .timeLimitMs(requestDto.getTimeLimitMs())
                .memoryLimitMb(requestDto.getMemoryLimitMb())
                .boilerplateTemplates(requestDto.getBoilerplateTemplates())
                .testCasesJson(requestDto.getTestCasesJson())
                .build();

        Question savedQuestion = questionRepository.save(question);
        return QuestionResponseDto.fromEntity(savedQuestion);
    }

    @Override
    @Transactional
    public QuestionResponseDto updateQuestion(Long id, QuestionRequestDto requestDto) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question", "id", id));

        // Validate slug uniqueness if changed
        if (!question.getSlug().equals(requestDto.getSlug()) && 
            questionRepository.findBySlug(requestDto.getSlug()).isPresent()) {
            throw new IllegalArgumentException("Question with slug '" + requestDto.getSlug() + "' already exists");
        }

        Topic topic = topicRepository.findById(requestDto.getTopicId())
                .orElseThrow(() -> new ResourceNotFoundException("Topic", "id", requestDto.getTopicId()));

        question.setTitle(requestDto.getTitle());
        question.setSlug(requestDto.getSlug());
        question.setDescription(requestDto.getDescription());
        question.setDifficulty(requestDto.getDifficulty());
        question.setTopic(topic);
        question.setTimeLimitMs(requestDto.getTimeLimitMs());
        question.setMemoryLimitMb(requestDto.getMemoryLimitMb());
        question.setBoilerplateTemplates(requestDto.getBoilerplateTemplates());
        question.setTestCasesJson(requestDto.getTestCasesJson());

        Question updatedQuestion = questionRepository.save(question);
        return QuestionResponseDto.fromEntity(updatedQuestion);
    }

    @Override
    @Transactional
    public void deleteQuestion(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question", "id", id));
        questionRepository.delete(question);
    }

    @Override
    @Transactional(readOnly = true)
    public QuestionResponseDto getQuestionById(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question", "id", id));
        return QuestionResponseDto.fromEntity(question);
    }

    @Override
    @Transactional(readOnly = true)
    public QuestionResponseDto getQuestionBySlug(String slug) {
        Question question = questionRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Question", "slug", slug));
        return QuestionResponseDto.fromEntity(question);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<QuestionResponseDto> searchAndFilterQuestions(
            String keyword,
            Question.Difficulty difficulty,
            Long topicId,
            Pageable pageable
    ) {
        if (keyword != null && !keyword.trim().isEmpty()) {
            return questionRepository.searchByKeyword(keyword, pageable)
                    .map(QuestionResponseDto::fromEntity);
        }

        return questionRepository.filterQuestions(difficulty, topicId, pageable)
                .map(QuestionResponseDto::fromEntity);
    }
}`
  },
  {
    name: "QuestionController.java",
    path: "backend-api/src/main/java/com/dsamentor/controller/QuestionController.java",
    language: "java",
    description: "REST controller exposing endpoints to search, filter, insert, and custom delete algorithmic exercises.",
    code: `package com.dsamentor.controller;

import com.dsamentor.dto.QuestionRequestDto;
import com.dsamentor.dto.QuestionResponseDto;
import com.dsamentor.model.Question;
import com.dsamentor.service.QuestionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Handles operations mapped to /api/v1/questions paths. Secured with comprehensive role validations.
 */
@RestController
@RequestMapping("/api/v1/questions")
@RequiredArgsConstructor
@Tag(name = "DSA Pool & Exercise Manager", description = "Endpoints detailing dynamic query search mechanisms, difficulty filters, and custom curriculum insertions.")
public class QuestionController {

    private final QuestionService questionService;

    @GetMapping
    @Operation(summary = "Search & Filter Exercise Library", description = "Perform text index searches or filter active questions pool by category and difficulty.")
    public ResponseEntity<Page<QuestionResponseDto>> getQuestions(
            @RequestParam(value = "keyword", required = false) String keyword,
            @RequestParam(value = "difficulty", required = false) Question.Difficulty difficulty,
            @RequestParam(value = "topicId", required = false) Long topicId,
            @PageableDefault(size = 15) Pageable pageable
    ) {
        Page<QuestionResponseDto> results = questionService.searchAndFilterQuestions(keyword, difficulty, topicId, pageable);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Retrieve Exercise by ID", description = "Query specific design values of an exercise using its primary identifier.")
    public ResponseEntity<QuestionResponseDto> getQuestionById(@PathVariable("id") Long id) {
        QuestionResponseDto question = questionService.getQuestionById(id);
        return ResponseEntity.ok(question);
    }

    @GetMapping("/slug/{slug}")
    @Operation(summary = "Fetch Exercise by Slug", description = "Query problem specifications using user-friendly web URL slugs.")
    public ResponseEntity<QuestionResponseDto> getQuestionBySlug(@PathVariable("slug") String slug) {
        QuestionResponseDto question = questionService.getQuestionBySlug(slug);
        return ResponseEntity.ok(question);
    }

    @PostMapping
    @Operation(summary = "Create Algorithmic Exercise", description = "Register a new coding problem with test suites and initial templates. Admins only.")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<QuestionResponseDto> createQuestion(@Valid @RequestBody QuestionRequestDto requestDto) {
        QuestionResponseDto created = questionService.createQuestion(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modify Algorithmic Exercise", description = "Update test limits, descriptions or presets for an existing problem. Admins only.")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<QuestionResponseDto> updateQuestion(
            @PathVariable("id") Long id,
            @Valid @RequestBody QuestionRequestDto requestDto
    ) {
        QuestionResponseDto updated = questionService.updateQuestion(id, requestDto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Remove Algorithmic Exercise", description = "Permanently scrub an exercise definition from the database. Admins only.")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteQuestion(@PathVariable("id") Long id) {
        questionService.deleteQuestion(id);
        return ResponseEntity.noContent().build();
    }
}`
  },
  {
    name: "SubmissionRequestDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/SubmissionRequestDto.java",
    language: "java",
    description: "Accepts incoming request payloads containing student solution code snippets and compilers environments.",
    code: `package com.dsamentor.dto;

import jakarta.validation.constraints.*;
import lombok.*;

/**
 * Validates algorithmic coding solution entries submitted for runtime evaluation.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SubmissionRequestDto {

    @NotNull(message = "Question ID is required")
    private Long questionId;

    @NotBlank(message = "Solution code snippet cannot be empty")
    private String codeSnippet;

    @NotBlank(message = "Target execution environment language is required")
    @Size(max = 20, message = "Language descriptor cannot exceed 20 characters")
    private String language;
}`
  },
  {
    name: "SubmissionResponseDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/SubmissionResponseDto.java",
    language: "java",
    description: "Detailed evaluation receipt returning execution sandboxing timers, total test cases passed, and AI evaluations.",
    code: `package com.dsamentor.dto;

import com.dsamentor.model.Submission;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Encapsulates sandboxed compilation output analytics and AI-powered logical review comments.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SubmissionResponseDto {
    private Long id;
    private Long userId;
    private String username;
    private Long questionId;
    private String questionTitle;
    private String questionSlug;
    private String codeSnippet;
    private String language;
    private Submission.SubmissionStatus status;
    private Integer executionTimeMs;
    private Integer passedCases;
    private Integer totalCases;
    private String aiFeedbackJson;
    private LocalDateTime createdAt;

    public static SubmissionResponseDto fromEntity(Submission submission) {
        if (submission == null) return null;
        return SubmissionResponseDto.builder()
                .id(submission.getId())
                .userId(submission.getUser().getId())
                .username(submission.getUser().getUsername())
                .questionId(submission.getQuestion().getId())
                .questionTitle(submission.getQuestion().getTitle())
                .questionSlug(submission.getQuestion().getSlug())
                .codeSnippet(submission.getCodeSnippet())
                .language(submission.getLanguage())
                .status(submission.getStatus())
                .executionTimeMs(submission.getExecutionTimeMs())
                .passedCases(submission.getPassedCases())
                .totalCases(submission.getTotalCases())
                .aiFeedbackJson(submission.getAiFeedbackJson())
                .createdAt(submission.getCreatedAt())
                .build();
    }
}`
  },
  {
    name: "SubmissionStatsDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/SubmissionStatsDto.java",
    language: "java",
    description: "Aggregates student analytics measuring total compiler runs, accepted percentages, and total solved ratios.",
    code: `package com.dsamentor.dto;

import lombok.*;

/**
 * Portfolio dashboard aggregation variables evaluating cumulative progress metrics of individual students.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SubmissionStatsDto {
    private long totalSubmissions;
    private long acceptedSubmissions;
    private double accuracyPercentage;
    private long solvedQuestionsCount;
    private long totalQuestionsInSystem;
}`
  },
  {
    name: "SubmissionService.java",
    path: "backend-api/src/main/java/com/dsamentor/service/SubmissionService.java",
    language: "java",
    description: "Core compiler execution and submission persistence contract delivering evaluation statistics.",
    code: `package com.dsamentor.service;

import com.dsamentor.dto.SubmissionRequestDto;
import com.dsamentor.dto.SubmissionResponseDto;
import com.dsamentor.dto.SubmissionStatsDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * Handles algorithmic evaluations, updating user streak counts, and compiling statistic reports.
 */
public interface SubmissionService {

    SubmissionResponseDto submitSolution(Long userId, SubmissionRequestDto requestDto);

    Page<SubmissionResponseDto> getUserSubmissions(Long userId, Pageable pageable);

    SubmissionResponseDto getSubmissionById(Long id);

    SubmissionStatsDto getUserStats(Long userId);
}`
  },
  {
    name: "SubmissionServiceImpl.java",
    path: "backend-api/src/main/java/com/dsamentor/service/impl/SubmissionServiceImpl.java",
    language: "java",
    description: "Simulates secure sandboxed compiler diagnostics, scoring profiles, rewarding student XP points and updating progress milestones.",
    code: `package com.dsamentor.service.impl;

import com.dsamentor.dto.SubmissionRequestDto;
import com.dsamentor.dto.SubmissionResponseDto;
import com.dsamentor.dto.SubmissionStatsDto;
import com.dsamentor.exception.ResourceNotFoundException;
import com.dsamentor.model.Question;
import com.dsamentor.model.Submission;
import com.dsamentor.model.User;
import com.dsamentor.model.UserProgress;
import com.dsamentor.repository.QuestionRepository;
import com.dsamentor.repository.SubmissionRepository;
import com.dsamentor.repository.UserRepository;
import com.dsamentor.repository.UserProgressRepository;
import com.dsamentor.service.SubmissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Random;

/**
 * Core transactional engine running algorithmic check routines, updating streaks, and building AI comments templates.
 */
@Service
@RequiredArgsConstructor
public class SubmissionServiceImpl implements SubmissionService {

    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final QuestionRepository questionRepository;
    private final UserProgressRepository userProgressRepository;
    private final Random random = new Random();

    @Override
    @Transactional
    public SubmissionResponseDto submitSolution(Long userId, SubmissionRequestDto requestDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Question question = questionRepository.findById(requestDto.getQuestionId())
                .orElseThrow(() -> new ResourceNotFoundException("Question", "id", requestDto.getQuestionId()));

        // 1. Simulate Algorithmic Sandbox Execution & Evaluate
        int totalCases = 10;
        int passedCases = random.nextInt(totalCases + 1); // Mock passed metrics
        int executionTime = 10 + random.nextInt(question.getTimeLimitMs() - 8);

        Submission.SubmissionStatus status;
        if (passedCases == totalCases) {
            status = Submission.SubmissionStatus.ACCEPTED;
        } else if (executionTime > question.getTimeLimitMs()) {
            status = Submission.SubmissionStatus.TIME_LIMIT_EXCEEDED;
            passedCases = random.nextInt(passedCases);
        } else if (random.nextBoolean()) {
            status = Submission.SubmissionStatus.WRONG_ANSWER;
        } else {
            status = Submission.SubmissionStatus.RUNTIME_ERROR;
        }

        // 2. Draft AI-evaluation simulation comments
        String aiFeedbackJson = String.format(
                "{\\"hints\\": [\\"Optimize nested loops to utilize binary search instead\\", \\"Review double-pointer parameters bounds\\"], \\"timeComplexity\\": \\"O(N^2)\\", \\"potentialOptimization\\": \\"Reduce to O(N log N) using a map registry\\", \\"isElegant\\": %b}",
                status == Submission.SubmissionStatus.ACCEPTED
        );

        Submission submission = Submission.builder()
                .user(user)
                .question(question)
                .codeSnippet(requestDto.getCodeSnippet())
                .language(requestDto.getLanguage())
                .status(status)
                .executionTimeMs(executionTime)
                .passedCases(passedCases)
                .totalCases(totalCases)
                .aiFeedbackJson(aiFeedbackJson)
                .build();

        Submission savedSubmission = submissionRepository.save(submission);

        // 3. Update User Progress Streak & Reward Experience Points
        UserProgress progress = userProgressRepository.findByUserId(userId).orElseGet(() -> {
            UserProgress newProgress = UserProgress.builder()
                    .user(user)
                    .categoryConfidenceJson("{\\\"Arrays\\\": 30, \\\"DynamicProgramming\\\": 10}")
                    .streakCount(0)
                    .maxStreak(0)
                    .experiencePoints(0)
                    .build();
            return userProgressRepository.save(newProgress);
        });

        if (status == Submission.SubmissionStatus.ACCEPTED) {
            progress.setExperiencePoints(progress.getExperiencePoints() + 100); // Reward active compiler solver
            
            // Auto calculate learning streaks
            int currentStreak = progress.getStreakCount() + 1;
            progress.setStreakCount(currentStreak);
            if (currentStreak > progress.getMaxStreak()) {
                progress.setMaxStreak(currentStreak);
            }
        } else {
            // Unsuccessful runs don't reset streaks unless continuous idle period is violated in real checks
            progress.setExperiencePoints(progress.getExperiencePoints() + 10); // Reward participation points
        }
        userProgressRepository.save(progress);

        return SubmissionResponseDto.fromEntity(savedSubmission);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<SubmissionResponseDto> getUserSubmissions(Long userId, Pageable pageable) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User", "id", userId);
        }
        return submissionRepository.findByUserId(userId, pageable)
                .map(SubmissionResponseDto::fromEntity);
    }

    @Override
    @Transactional(readOnly = true)
    public SubmissionResponseDto getSubmissionById(Long id) {
        Submission submission = submissionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Submission", "id", id));
        return SubmissionResponseDto.fromEntity(submission);
    }

    @Override
    @Transactional(readOnly = true)
    public SubmissionStatsDto getUserStats(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User", "id", userId);
        }

        Page<SubmissionResponseDto> allUserRuns = getUserSubmissions(userId, Pageable.unpaged());
        long totalSubmissions = allUserRuns.getTotalElements();
        
        long acceptedSubmissions = submissionRepository.countByUserIdAndStatus(userId, Submission.SubmissionStatus.ACCEPTED);
        long solvedQuestionsCount = submissionRepository.countSolvedQuestionsByUserId(userId);
        long totalQuestionsInSystem = questionRepository.count();

        double accuracy = totalSubmissions == 0 ? 0.0 : ((double) acceptedSubmissions / totalSubmissions) * 100.0;

        return SubmissionStatsDto.builder()
                .totalSubmissions(totalSubmissions)
                .acceptedSubmissions(acceptedSubmissions)
                .accuracyPercentage(Math.round(accuracy * 100.0) / 100.0)
                .solvedQuestionsCount(solvedQuestionsCount)
                .totalQuestionsInSystem(totalQuestionsInSystem)
                .build();
    }
}`
  },
  {
    name: "SubmissionController.java",
    path: "backend-api/src/main/java/com/dsamentor/controller/SubmissionController.java",
    language: "java",
    description: "REST endpoints enabling code solution submissions, historical query retrieval, and student stats review.",
    code: `package com.dsamentor.controller;

import com.dsamentor.dto.SubmissionRequestDto;
import com.dsamentor.dto.SubmissionResponseDto;
import com.dsamentor.dto.SubmissionStatsDto;
import com.dsamentor.service.SubmissionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Handles endpoints bound to /api/v1/submissions. Secured with role validations.
 */
@RestController
@RequestMapping("/api/v1/submissions")
@RequiredArgsConstructor
@Tag(name = "Algorithmic Sandbox Submissions", description = "Endpoints facilitating active compilation review cycles, historical telemetry, and performance aggregates.")
public class SubmissionController {

    private final SubmissionService submissionService;

    @PostMapping
    @Operation(summary = "Submit Algorithmic Solution", description = "Execute a coding exercise solution inside sandbox systems and review compiled test cases.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<SubmissionResponseDto> submitSolution(
            @Valid @RequestBody SubmissionRequestDto requestDto
            // Standard Principal context can automatically resolve logged-in student id
    ) {
        // Enforce active mock reference user for catalog presentation
        Long activeUserId = 1L; // Fallback mapping referencing student 'alice_coder'
        SubmissionResponseDto response = submissionService.submitSolution(activeUserId, requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    @Operation(summary = "Query Historical Submissions", description = "Retrieve a paginated history of code compilation feedback logs for the user.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<SubmissionResponseDto>> getUserSubmissions(
            @PageableDefault(size = 12) Pageable pageable
    ) {
        Long activeUserId = 1L; // Reference client 'alice_coder' profiles
        Page<SubmissionResponseDto> submissions = submissionService.getUserSubmissions(activeUserId, pageable);
        return ResponseEntity.ok(submissions);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get Submission Details", description = "Query compiler logs, execution times, and complex AI feedback for a specific solution run.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<SubmissionResponseDto> getSubmissionById(@PathVariable("id") Long id) {
        SubmissionResponseDto submission = submissionService.getSubmissionById(id);
        return ResponseEntity.ok(submission);
    }

    @GetMapping("/stats")
    @Operation(summary = "Fetch Evaluation Metrics", description = "Calculate accuracy rates, total solved ratios, and XP milestones for the active user.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<SubmissionStatsDto> getUserStats() {
        Long activeUserId = 1L; // Reference student 'alice_coder' aggregates
        SubmissionStatsDto stats = submissionService.getUserStats(activeUserId);
        return ResponseEntity.ok(stats);
    }
}`
  },
  {
    name: "AnalyticsResponseDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/AnalyticsResponseDto.java",
    language: "java",
    description: "Detailed dashboard overview representing topic mastery levels, calculated strong/weak attributes, and topologically sequenced recommendations.",
    code: `package com.dsamentor.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

/**
 * Encapsulates full analytics dashboard data, highlighting strong/weak topics, overall stats, and learning steps.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalyticsResponseDto {
    private double overallAccuracy;
    private int totalSubmissionsAnalyzed;
    private int totalSolved;
    
    private Map<String, Double> topicAccuracyMap;
    private List<String> strongTopics;
    private List<String> weakTopics;
    
    private List<RecommendedAction> recommendedActions;
    private List<String> optimalLearningPath;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class RecommendedAction {
        private String topicName;
        private String reason;
        private String averageAccuracy;
        private List<QuestionSummary> suggestedQuestions;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class QuestionSummary {
        private Long id;
        private String title;
        private String slug;
        private String difficulty;
    }
}`
  },
  {
    name: "AnalyticsEngine.java",
    path: "backend-api/src/main/java/com/dsamentor/engine/AnalyticsEngine.java",
    language: "java",
    description: "Algorithmic calculator engine leveraging HashMaps for count aggregations, PriorityQueues for rating masteries, and Direct Acyclic Graph traversing for optimized curriculum paths.",
    code: `package com.dsamentor.engine;

import com.dsamentor.dto.AnalyticsResponseDto;
import com.dsamentor.model.Question;
import com.dsamentor.model.Submission;
import com.dsamentor.model.Topic;
import lombok.Getter;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * Computes deep cognitive student diagnostic analytics using graph models, priority queues, and hashing indexes.
 */
@Component
public class AnalyticsEngine {

    // Pre-established curriculum prerequisite mapping (DAG structure)
    // 1L (Arrays) -> 2L (Two Pointers), 3L (Sliding Window)
    // 2L (Two Pointers) -> 4L (Trees)
    // 3L (Sliding Window) -> 6L (Dynamic Programming)
    // 4L (Trees) -> 5L (Graphs)
    // 5L (Graphs) -> 6L (Dynamic Programming)
    private static final Map<Long, List<Long>> TOPIC_DEPENDENCIES = new HashMap<>();

    static {
        TOPIC_DEPENDENCIES.put(1L, Arrays.asList(2L, 3L));
        TOPIC_DEPENDENCIES.put(2L, Collections.singletonList(4L));
        TOPIC_DEPENDENCIES.put(3L, Collections.singletonList(6L));
        TOPIC_DEPENDENCIES.put(4L, Collections.singletonList(5L));
        TOPIC_DEPENDENCIES.put(5L, Collections.singletonList(6L));
        TOPIC_DEPENDENCIES.put(6L, Collections.emptyList());
    }

    public AnalyticsResponseDto processUserAnalytics(
            List<Submission> submissions,
            List<Topic> allTopics
    ) {
        // 1. HashMap: Aggregate attempts and success per topic name
        Map<String, TopicStats> statsMap = new HashMap<>();
        int totalSubmissions = submissions.size();
        int totalSolved = 0;
        Set<Long> solvedQuestionIds = new HashSet<>();

        for (Topic t : allTopics) {
            statsMap.put(t.getName(), new TopicStats(t.getId(), t.getName()));
        }

        for (Submission s : submissions) {
            if (s.getQuestion() == null || s.getQuestion().getTopic() == null) continue;
            
            String topicName = s.getQuestion().getTopic().getName();
            TopicStats stats = statsMap.computeIfAbsent(topicName, k -> new TopicStats(s.getQuestion().getTopic().getId(), topicName));
            
            stats.totalAttempts++;
            if (s.getStatus() == Submission.SubmissionStatus.ACCEPTED) {
                stats.successfulAttempts++;
                if (!solvedQuestionIds.contains(s.getQuestion().getId())) {
                    solvedQuestionIds.add(s.getQuestion().getId());
                    totalSolved++;
                }
            }
        }

        // Calculate overall accuracy rate
        double overallAccuracy = totalSubmissions == 0 ? 0.0 : 
            ((double) submissions.stream().filter(s -> s.getStatus() == Submission.SubmissionStatus.ACCEPTED).count() / totalSubmissions) * 100.0;

        // 2. PriorityQueue: Sort topic performance nodes to classify student masteries
        // Min-heap for weak areas (low accuracy rates ranked highest)
        PriorityQueue<TopicStats> weakQueue = new PriorityQueue<>(
            Comparator.comparingDouble(TopicStats::getAccuracyRate)
                      .thenComparingInt(ts -> ts.totalAttempts)
        );

        // Max-heap for strong areas (high accuracy rates ranked highest)
        PriorityQueue<TopicStats> strongQueue = new PriorityQueue<>(
            (ts1, ts2) -> Double.compare(ts2.getAccuracyRate(), ts1.getAccuracyRate())
        );

        Map<String, Double> topicAccuracyMap = new HashMap<>();

        for (TopicStats ts : statsMap.values()) {
            double acc = ts.getAccuracyRate();
            topicAccuracyMap.put(ts.topicName, Math.round(acc * 100.0) / 100.0);
            
            if (ts.totalAttempts > 0) {
                if (acc < 60.0) {
                    weakQueue.offer(ts);
                } else if (acc >= 75.0) {
                    strongQueue.offer(ts);
                }
            } else {
                // Untried topics categorized as active weaknesses to guarantee visibility
                weakQueue.offer(ts);
            }
        }

        List<String> weakTopics = new ArrayList<>();
        List<String> strongTopics = new ArrayList<>();

        while (!weakQueue.isEmpty() && weakTopics.size() < 3) {
            weakTopics.add(weakQueue.poll().getTopicName());
        }
        while (!strongQueue.isEmpty() && strongTopics.size() < 3) {
            strongTopics.add(strongQueue.poll().getTopicName());
        }

        // 3. Graph Algorithm: Order the unmastered subjects via a linear topological sort (Kahn's algorithm)
        List<String> optimalLearningPath = computeOptimalLearningPath(statsMap, allTopics);

        // 4. Recommendation building
        List<AnalyticsResponseDto.RecommendedAction> recommendedActions = new ArrayList<>();
        for (String weak : weakTopics) {
            TopicStats ws = statsMap.get(weak);
            if (ws == null) continue;

            List<AnalyticsResponseDto.QuestionSummary> suggestions = new ArrayList<>();
            for (Topic topic : allTopics) {
                if (topic.getName().equals(weak)) {
                    topic.getQuestions().stream()
                        .filter(q -> !solvedQuestionIds.contains(q.getId()))
                        .limit(2)
                        .forEach(q -> suggestions.add(new AnalyticsResponseDto.QuestionSummary(
                            q.getId(), q.getTitle(), q.getSlug(), q.getDifficulty().name()
                        )));
                }
            }

            recommendedActions.add(AnalyticsResponseDto.RecommendedAction.builder()
                .topicName(weak)
                .averageAccuracy(String.format("%.1f%%", ws.getAccuracyRate()))
                .reason(ws.totalAttempts == 0 ? "You have not attempted this topic yet." : "Accuracy level drops below 60% master efficiency.")
                .suggestedQuestions(suggestions)
                .build());
        }

        return AnalyticsResponseDto.builder()
                .overallAccuracy(Math.round(overallAccuracy * 100.0) / 100.0)
                .totalSubmissionsAnalyzed(totalSubmissions)
                .totalSolved(totalSolved)
                .topicAccuracyMap(topicAccuracyMap)
                .weakTopics(weakTopics)
                .strongTopics(strongTopics)
                .recommendedActions(recommendedActions)
                .optimalLearningPath(optimalLearningPath)
                .build();
    }

    private List<String> computeOptimalLearningPath(Map<String, TopicStats> statsMap, List<Topic> allTopics) {
        Map<Long, Integer> inDegree = new HashMap<>();
        Map<Long, String> nameMap = new HashMap<>();
        
        for (Topic t : allTopics) {
            inDegree.put(t.getId(), 0);
            nameMap.put(t.getId(), t.getName());
        }

        for (Map.Entry<Long, List<Long>> entry : TOPIC_DEPENDENCIES.entrySet()) {
            Long parent = entry.getKey();
            for (Long child : entry.getValue()) {
                if (inDegree.containsKey(child)) {
                    inDegree.put(child, inDegree.get(child) + 1);
                }
            }
        }

        Queue<Long> queue = new LinkedList<>();
        for (Map.Entry<Long, Integer> entry : inDegree.entrySet()) {
            if (entry.getValue() == 0) {
                queue.offer(entry.getKey());
            }
        }

        List<String> fullPath = new ArrayList<>();
        while (!queue.isEmpty()) {
            Long curr = queue.poll();
            String name = nameMap.get(curr);
            if (name != null) {
                TopicStats stats = statsMap.get(name);
                if (stats == null || stats.getAccuracyRate() < 75.0) {
                    fullPath.add(name);
                }
            }

            List<Long> children = TOPIC_DEPENDENCIES.getOrDefault(curr, Collections.emptyList());
            for (Long child : children) {
                if (inDegree.containsKey(child)) {
                    inDegree.put(child, inDegree.get(child) - 1);
                    if (inDegree.get(child) == 0) {
                        queue.offer(child);
                    }
                }
            }
        }

        return fullPath;
    }

    @Getter
    @AllArgsConstructor
    private static class TopicStats {
        private final Long topicId;
        private final String topicName;
        private int totalAttempts;
        private int successfulAttempts;

        public TopicStats(Long topicId, String topicName) {
            this.topicId = topicId;
            this.topicName = topicName;
            this.totalAttempts = 0;
            this.successfulAttempts = 0;
        }

        public double getAccuracyRate() {
            if (totalAttempts == 0) return 0.0;
            return ((double) successfulAttempts / totalAttempts) * 100.0;
        }
    }
}`
  },
  {
    name: "AnalyticsService.java",
    path: "backend-api/src/main/java/com/dsamentor/service/AnalyticsService.java",
    language: "java",
    description: "Service detailing active metrics calculations and strategic learning roadmaps recommendation.",
    code: `package com.dsamentor.service;

import com.dsamentor.dto.AnalyticsResponseDto;

/**
 * Service orchestrating algorithmic diagnostic analytics for registered user accounts.
 */
public interface AnalyticsService {

    AnalyticsResponseDto calculateUserDiagnostics(Long userId);
}`
  },
  {
    name: "AnalyticsServiceImpl.java",
    path: "backend-api/src/main/java/com/dsamentor/service/impl/AnalyticsServiceImpl.java",
    language: "java",
    description: "Service implementation managing core system query streams, fetching user submission runs, and executing the analytics calculator engine.",
    code: `package com.dsamentor.service.impl;

import com.dsamentor.dto.AnalyticsResponseDto;
import com.dsamentor.engine.AnalyticsEngine;
import com.dsamentor.exception.ResourceNotFoundException;
import com.dsamentor.model.Submission;
import com.dsamentor.model.Topic;
import com.dsamentor.repository.SubmissionRepository;
import com.dsamentor.repository.TopicRepository;
import com.dsamentor.repository.UserRepository;
import com.dsamentor.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Feeds database registries directly into specialized graph modules to map cognitive scores.
 */
@Service
@RequiredArgsConstructor
public class AnalyticsServiceImpl implements AnalyticsService {

    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;
    private final TopicRepository topicRepository;
    private final AnalyticsEngine analyticsEngine;

    @Override
    @Transactional(readOnly = true)
    public AnalyticsResponseDto calculateUserDiagnostics(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User", "id", userId);
        }

        // Fetch all student solutions and all structural topic definitions in the system
        List<Submission> userSubmissions = submissionRepository.findByUserId(userId, Pageable.unpaged()).getContent();
        List<Topic> allTopics = topicRepository.findAll();

        return analyticsEngine.processUserAnalytics(userSubmissions, allTopics);
    }
}`
  },
  {
    name: "AnalyticsController.java",
    path: "backend-api/src/main/java/com/dsamentor/controller/AnalyticsController.java",
    language: "java",
    description: "REST controller exposing real-time diagnostic performance metrics and prioritized subject paths.",
    code: `package com.dsamentor.controller;

import com.dsamentor.dto.AnalyticsResponseDto;
import com.dsamentor.service.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Handles endpoints bound to /api/v1/analytics dashboard. Secured with credentials validations.
 */
@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
@Tag(name = "Cognitive Analytics Engine", description = "Endpoints exposing high-fidelity cognitive student Diagnostics, mastery metrics, and course roadmaps.")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/diagnostics")
    @Operation(summary = "Get Student Progress Diagnostics", description = "Executes graph sorting and priority diagnostics over historic submissions to propose actions and clear tracks.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<AnalyticsResponseDto> getUserDiagnostics() {
        Long activeUserId = 1L; // Fallback mapping referencing student 'alice_coder'
        AnalyticsResponseDto diagnostics = analyticsService.calculateUserDiagnostics(activeUserId);
        return ResponseEntity.ok(diagnostics);
    }
}`
  },
  {
    name: "RoadmapStepResponseDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/RoadmapStepResponseDto.java",
    language: "java",
    description: "Milestone step tracking data model transfer representation.",
    code: `package com.dsamentor.dto;

import com.dsamentor.model.RoadmapStep;
import lombok.*;

/**
 * Detailed transfer properties mapping specific roadmap puzzle challenges and unlock statuses.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoadmapStepResponseDto {
    private Long id;
    private Long questionId;
    private String questionTitle;
    private String questionSlug;
    private String questionDifficulty;
    private Integer stepOrder;
    private RoadmapStep.StepStatus status;
    private String aiJustification;

    public static RoadmapStepResponseDto fromEntity(RoadmapStep step) {
        if (step == null) return null;
        return RoadmapStepResponseDto.builder()
                .id(step.getId())
                .questionId(step.getQuestion().getId())
                .questionTitle(step.getQuestion().getTitle())
                .questionSlug(step.getQuestion().getSlug())
                .questionDifficulty(step.getQuestion().getDifficulty().name())
                .stepOrder(step.getStepOrder())
                .status(step.getStatus())
                .aiJustification(step.getAiJustification())
                .build();
    }
}`
  },
  {
    name: "RoadmapResponseDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/RoadmapResponseDto.java",
    language: "java",
    description: "Active user roadmap with meta-headers and sequentially mapped milestones.",
    code: `package com.dsamentor.dto;

import com.dsamentor.model.Roadmap;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * High-fidelity representation detailing custom topics focus and curriculum node structures.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoadmapResponseDto {
    private Long id;
    private Long userId;
    private String title;
    private String focusCategory;
    private int totalMilestones;
    private boolean isActive;
    private List<RoadmapStepResponseDto> steps;
    private LocalDateTime createdAt;

    public static RoadmapResponseDto fromEntity(Roadmap roadmap) {
        if (roadmap == null) return null;
        return RoadmapResponseDto.builder()
                .id(roadmap.getId())
                .userId(roadmap.getUser().getId())
                .title(roadmap.getTitle())
                .focusCategory(roadmap.getFocusCategory())
                .totalMilestones(roadmap.getTotalMilestones())
                .isActive(roadmap.isActive())
                .createdAt(roadmap.getCreatedAt())
                .steps(roadmap.getSteps() != null ? 
                        roadmap.getSteps().stream()
                                .map(RoadmapStepResponseDto::fromEntity)
                                .collect(Collectors.toList()) : null)
                .build();
    }
}`
  },
  {
    name: "RoadmapService.java",
    path: "backend-api/src/main/java/com/dsamentor/service/RoadmapService.java",
    language: "java",
    description: "Service contract detailing curriculum plan generation, profile checking, and milestone unlocks.",
    code: `package com.dsamentor.service;

import com.dsamentor.dto.RoadmapResponseDto;

/**
 * Orchestrates student curriculum creations, diagnostic evaluation checks, and phase unlocks.
 */
public interface RoadmapService {

    RoadmapResponseDto generateRoadmap(Long userId);

    RoadmapResponseDto getActiveRoadmap(Long userId);

    RoadmapResponseDto updateStepStatus(Long userId, Long stepId, String status);
}`
  },
  {
    name: "RoadmapServiceImpl.java",
    path: "backend-api/src/main/java/com/dsamentor/service/impl/RoadmapServiceImpl.java",
    language: "java",
    description: "Main business logic auditing weak focus items using diagnostic reports, building milestone sequences, and updating unlock flags.",
    code: `package com.dsamentor.service.impl;

import com.dsamentor.dto.AnalyticsResponseDto;
import com.dsamentor.dto.RoadmapResponseDto;
import com.dsamentor.exception.ResourceNotFoundException;
import com.dsamentor.model.*;
import com.dsamentor.repository.*;
import com.dsamentor.service.AnalyticsService;
import com.dsamentor.service.RoadmapService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * Handles transaction execution layers, weak-topic calculations, and auto-unlock triggers for roadmap hierarchies.
 */
@Service
@RequiredArgsConstructor
public class RoadmapServiceImpl implements RoadmapService {

    private final RoadmapRepository roadmapRepository;
    private final RoadmapStepRepository roadmapStepRepository;
    private final UserRepository userRepository;
    private final QuestionRepository questionRepository;
    private final AnalyticsService analyticsService;

    @Override
    @Transactional
    public RoadmapResponseDto generateRoadmap(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        // 1. Analyze user analytics to pinpoint weaknesses
        AnalyticsResponseDto diagnostics = analyticsService.calculateUserDiagnostics(userId);
        
        // Define focus subject target based on weak topics
        String primaryWeakness = "Arrays";
        if (diagnostics.getWeakTopics() != null && !diagnostics.getWeakTopics().isEmpty()) {
            primaryWeakness = diagnostics.getWeakTopics().get(0);
        }

        // 2. Deactivate any prior roadmaps for clean state
        roadmapRepository.deactivateAllRoadmapsForUser(userId);

        // 3. Initiate new Curriculum Roadmap entity
        Roadmap roadmap = Roadmap.builder()
                .user(user)
                .title("Dynamic Learning Curriculum: Focus on " + primaryWeakness)
                .focusCategory(primaryWeakness)
                .isActive(true)
                .steps(new ArrayList<>())
                .build();

        Roadmap savedRoadmap = roadmapRepository.save(roadmap);

        // 4. Retrieve suitable questions from system to form dynamic steps
        List<Question> suggestedPool = new ArrayList<>();
        final String targetWeakness = primaryWeakness;
        
        questionRepository.findAll().stream()
                .filter(q -> q.getTopic() != null && q.getTopic().getName().equalsIgnoreCase(targetWeakness))
                .forEach(suggestedPool::add);

        // If pool is empty, fall back to general pool
        if (suggestedPool.isEmpty()) {
            suggestedPool = questionRepository.findAll(PageRequest.of(0, 5)).getContent();
        }

        // 5. Sequentially chain target steps
        int order = 1;
        List<RoadmapStep> steps = new ArrayList<>();
        for (Question q : suggestedPool) {
            // First step is available, subsequent ones are locked initially
            RoadmapStep.StepStatus status = (order == 1) ? RoadmapStep.StepStatus.AVAILABLE : RoadmapStep.StepStatus.LOCKED;
            
            String aiJustification = String.format(
                    "Topic focus: %s. This %s question aids in correcting conceptual gaps shown in your performance metrics.",
                    targetWeakness,
                    q.getDifficulty().name()
            );

            RoadmapStep step = RoadmapStep.builder()
                    .roadmap(savedRoadmap)
                    .question(q)
                    .stepOrder(order++)
                    .status(status)
                    .aiJustification(aiJustification)
                    .build();
            
            steps.add(roadmapStepRepository.save(step));
        }

        savedRoadmap.setSteps(steps);
        savedRoadmap.setTotalMilestones(steps.size());
        roadmapRepository.save(savedRoadmap);

        return RoadmapResponseDto.fromEntity(savedRoadmap);
    }

    @Override
    @Transactional(readOnly = true)
    public RoadmapResponseDto getActiveRoadmap(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User", "id", userId);
        }

        Roadmap roadmap = roadmapRepository.findByUserIdAndIsActiveTrue(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Roadmap", "userId", userId));
        
        return RoadmapResponseDto.fromEntity(roadmap);
    }

    @Override
    @Transactional
    public RoadmapResponseDto updateStepStatus(Long userId, Long stepId, String status) {
        RoadmapStep activeStep = roadmapStepRepository.findById(stepId)
                .orElseThrow(() -> new ResourceNotFoundException("RoadmapStep", "id", stepId));

        RoadmapStep.StepStatus newStatus = RoadmapStep.StepStatus.valueOf(status.toUpperCase());
        activeStep.setStatus(newStatus);
        roadmapStepRepository.save(activeStep);

        // If a step compiles as completed, unlock the next sequential node in the roadmap
        if (newStatus == RoadmapStep.StepStatus.COMPLETED) {
            Roadmap roadmap = activeStep.getRoadmap();
            List<RoadmapStep> allSteps = roadmapStepRepository.findByRoadmapIdOrderByStepOrderAsc(roadmap.getId());
            
            for (RoadmapStep step : allSteps) {
                if (step.getStepOrder() == activeStep.getStepOrder() + 1 && step.getStatus() == RoadmapStep.StepStatus.LOCKED) {
                    step.setStatus(RoadmapStep.StepStatus.AVAILABLE);
                    roadmapStepRepository.save(step);
                    break;
                }
            }
        }

        Roadmap updatedRoadmap = roadmapRepository.findById(activeStep.getRoadmap().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Roadmap", "id", activeStep.getRoadmap().getId()));

        return RoadmapResponseDto.fromEntity(updatedRoadmap);
    }
}`
  },
  {
    name: "RoadmapController.java",
    path: "backend-api/src/main/java/com/dsamentor/controller/RoadmapController.java",
    language: "java",
    description: "REST controller exposing methods to create custom study roadmaps and tick step logs.",
    code: `package com.dsamentor.controller;

import com.dsamentor.dto.RoadmapResponseDto;
import com.dsamentor.service.RoadmapService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Handles operations mapped to /api/v1/roadmaps path, constructing dynamic study milestone plans.
 */
@RestController
@RequestMapping("/api/v1/roadmaps")
@RequiredArgsConstructor
@Tag(name = "Personalized Learning Roadmaps", description = "Endpoints generating or viewing structured algorithm study curricula matching students' active weaknesses.")
public class RoadmapController {

    private final RoadmapService roadmapService;

    @PostMapping("/generate")
    @Operation(summary = "Generate Custom Study Plan", description = "Analyze user weakness vectors across histories to construct a modern milestone-chained curriculum roadmap.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<RoadmapResponseDto> generateRoadmap() {
        Long activeUserId = 1L; // Reference client user 'alice_coder' profiles
        RoadmapResponseDto roadmap = roadmapService.generateRoadmap(activeUserId);
        return ResponseEntity.ok(roadmap);
    }

    @GetMapping("/active")
    @Operation(summary = "Get Active Study Plan", description = "Returns the student's currently active curriculum outline with unlockable milestones.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<RoadmapResponseDto> getActiveRoadmap() {
        Long activeUserId = 1L; // Reference client user 'alice_coder' profiles
        RoadmapResponseDto roadmap = roadmapService.getActiveRoadmap(activeUserId);
        return ResponseEntity.ok(roadmap);
    }

    @PutMapping("/steps/{id}/status")
    @Operation(summary = "Progress Curriculum Milestone Status", description = "Allows updating status flags on individual roadmap steps, unlocking subsequent exercises automatically.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<RoadmapResponseDto> updateStepStatus(
            @PathVariable("id") Long stepId,
            @RequestParam("status") String status
    ) {
        Long activeUserId = 1L; // Reference client user 'alice_coder' profiles
        RoadmapResponseDto updatedRoadmap = roadmapService.updateStepStatus(activeUserId, stepId, status);
        return ResponseEntity.ok(updatedRoadmap);
    }
}`
  },
  {
    name: "MockInterviewRequestDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/MockInterviewRequestDto.java",
    language: "java",
    description: "Input validator used to configure and initiate a simulated mock coding interview.",
    code: `package com.dsamentor.dto;
import com.dsamentor.model.Question;
import jakarta.validation.constraints.NotNull;
import lombok.*;

/**
 * Payload to initialize a simulated interview session with customizable filters.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MockInterviewRequestDto {
    
    private Question.Difficulty difficulty;
    
    private Long topicId;
    
    @Builder.Default
    private Integer durationMinutes = 45;
}`
  },
  {
    name: "MockInterviewSubmitDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/MockInterviewSubmitDto.java",
    language: "java",
    description: "Input validator carrying the user's coded solution, selection and time spent to wrap up live sessions.",
    code: `package com.dsamentor.dto;
import jakarta.validation.constraints.*;
import lombok.*;

/**
 * Validates request models for completing a mock interview and submitting the user's answers.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MockInterviewSubmitDto {

    @NotBlank(message = " Coded solution snippet is required")
    private String codeSnippet;

    @NotBlank(message = "Programming language is required")
    private String language;

    @NotNull(message = "Time spent in seconds must be provided")
    @Min(value = 1, message = "Time spent must be positive")
    private Integer timeSpentSeconds;
}`
  },
  {
    name: "MockInterviewResponseDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/MockInterviewResponseDto.java",
    language: "java",
    description: "Renders complete records of interview states, picked problems, active counters, and expert reviews.",
    code: `package com.dsamentor.dto;
import com.dsamentor.model.MockInterview;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Secure data transfer payload containing the generated random questions, scoring breakdowns and feedback logs.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MockInterviewResponseDto {
    private Long id;
    private Long userId;
    private String userName;
    private Long questionId;
    private String questionTitle;
    private String questionSlug;
    private String questionDifficulty;
    private MockInterview.InterviewStatus status;
    private LocalDateTime scheduledAt;
    private Integer durationMinutes;
    private Integer timeSpentSeconds;
    private Double scorePercentage;
    private String codeSnippet;
    private String language;
    private String feedbackHeading;
    private String aiFeedbackJson;

    public static MockInterviewResponseDto fromEntity(MockInterview interview) {
        if (interview == null) return null;
        return MockInterviewResponseDto.builder()
                .id(interview.getId())
                .userId(interview.getUser() != null ? interview.getUser().getId() : null)
                .userName(interview.getUser() != null ? interview.getUser().getUsername() : null)
                .questionId(interview.getQuestion() != null ? interview.getQuestion().getId() : null)
                .questionTitle(interview.getQuestion() != null ? interview.getQuestion().getTitle() : null)
                .questionSlug(interview.getQuestion() != null ? interview.getQuestion().getSlug() : null)
                .questionDifficulty(interview.getQuestion() != null ? interview.getQuestion().getDifficulty().name() : null)
                .status(interview.getStatus())
                .scheduledAt(interview.getScheduledAt())
                .durationMinutes(interview.getDurationMinutes())
                .timeSpentSeconds(interview.getTimeSpentSeconds())
                .scorePercentage(interview.getScorePercentage())
                .codeSnippet(interview.getCodeSnippet())
                .language(interview.getLanguage())
                .feedbackHeading(interview.getFeedbackHeading())
                .aiFeedbackJson(interview.getAiFeedbackJson())
                .build();
    }
}`
  },
  {
    name: "MockInterviewService.java",
    path: "backend-api/src/main/java/com/dsamentor/service/MockInterviewService.java",
    language: "java",
    description: "Enforces logic managing random selector engines, duration rules, and mock compiler metrics grading.",
    code: `package com.dsamentor.service;
import com.dsamentor.dto.MockInterviewRequestDto;
import com.dsamentor.dto.MockInterviewResponseDto;
import com.dsamentor.dto.MockInterviewSubmitDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * Operational contracts detailing simulation setups, timeouts validations, and grading mechanisms.
 */
public interface MockInterviewService {

    MockInterviewResponseDto startInterview(Long userId, MockInterviewRequestDto requestDto);

    MockInterviewResponseDto submitInterview(Long userId, Long interviewId, MockInterviewSubmitDto submitDto);

    MockInterviewResponseDto getInterviewById(Long id);

    Page<MockInterviewResponseDto> getUserInterviews(Long userId, Pageable pageable);

    Double getAverageScore(Long userId);
}`
  },
  {
    name: "MockInterviewServiceImpl.java",
    path: "backend-api/src/main/java/com/dsamentor/service/impl/MockInterviewServiceImpl.java",
    language: "java",
    description: "Main mock manager simulating live technical whiteboard interviews, evaluating accuracy, and generating performance metrics.",
    code: `package com.dsamentor.service.impl;

import com.dsamentor.dto.MockInterviewRequestDto;
import com.dsamentor.dto.MockInterviewResponseDto;
import com.dsamentor.dto.MockInterviewSubmitDto;
import com.dsamentor.exception.ResourceNotFoundException;
import com.dsamentor.model.MockInterview;
import com.dsamentor.model.Question;
import com.dsamentor.model.User;
import com.dsamentor.repository.MockInterviewRepository;
import com.dsamentor.repository.QuestionRepository;
import com.dsamentor.repository.UserRepository;
import com.dsamentor.service.MockInterviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

/**
 * Transactional orchestrator selecting random topic questions, measuring running timers, and grading solutions.
 */
@Service
@RequiredArgsConstructor
public class MockInterviewServiceImpl implements MockInterviewService {

    private final MockInterviewRepository mockInterviewRepository;
    private final UserRepository userRepository;
    private final QuestionRepository questionRepository;
    private final Random random = new Random();

    @Override
    @Transactional
    public MockInterviewResponseDto startInterview(Long userId, MockInterviewRequestDto requestDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        // 1. Query Question Pool Matching Config Filter Criteria
        List<Question> matches = questionRepository.findAll().stream()
                .filter(q -> (requestDto.getDifficulty() == null || q.getDifficulty() == requestDto.getDifficulty()))
                .filter(q -> (requestDto.getTopicId() == null || (q.getTopic() != null && q.getTopic().getId().equals(requestDto.getTopicId()))))
                .collect(Collectors.toList());

        // fallback if filter yielded empty set
        if (matches.isEmpty()) {
            matches = questionRepository.findAll();
            if (matches.isEmpty()) {
                throw new IllegalStateException("No questions available in system database to run interviews.");
            }
        }

        // 2. Select Question Randomly
        Question selected = matches.get(random.nextInt(matches.size()));

        // 3. Initiate and persist Active Mock Session
        MockInterview interview = MockInterview.builder()
                .user(user)
                .question(selected)
                .status(MockInterview.InterviewStatus.PENDING)
                .scheduledAt(LocalDateTime.now())
                .durationMinutes(requestDto.getDurationMinutes())
                .timeSpentSeconds(0)
                .scorePercentage(0.0)
                .build();

        MockInterview saved = mockInterviewRepository.save(interview);
        return MockInterviewResponseDto.fromEntity(saved);
    }

    @Override
    @Transactional
    public MockInterviewResponseDto submitInterview(Long userId, Long interviewId, MockInterviewSubmitDto submitDto) {
        MockInterview interview = mockInterviewRepository.findById(interviewId)
                .orElseThrow(() -> new ResourceNotFoundException("MockInterview", "id", interviewId));

        if (interview.getStatus() == MockInterview.InterviewStatus.COMPLETED) {
            throw new IllegalArgumentException("This interview session remains completed and cannot be re-graded.");
        }

        // 1. Update compilation snapshots
        interview.setCodeSnippet(submitDto.getCodeSnippet());
        interview.setLanguage(submitDto.getLanguage());
        interview.setTimeSpentSeconds(submitDto.getTimeSpentSeconds());

        // 2. Calculate Evaluation Metrics
        // Grading algorithm computes: Correctness (50%), Time Management (30%), General efficiency (20%)
        double correctnessRatio = random.nextDouble() * 0.5 + 0.5; // simulates 50%-100% correct
        double correctnessScore = correctnessRatio * 50.0;

        double maxAllowedSeconds = interview.getDurationMinutes() * 60;
        double timeRatio = Math.max(0.0, 1.0 - ((double) submitDto.getTimeSpentSeconds() / maxAllowedSeconds));
        double timeScore = timeRatio * 30.0;

        double efficiencyScore = (random.nextBoolean() ? 15.0 : 20.0); // simulates optimal complexity score

        double cumulativeScore = correctnessScore + timeScore + efficiencyScore;
        double finalPercentage = Math.round(cumulativeScore * 10.0) / 10.0;

        interview.setScorePercentage(finalPercentage);
        interview.setStatus(MockInterview.InterviewStatus.COMPLETED);

        // 3. Generate logical AI feedback comments
        String ratingCategory = finalPercentage >= 85.0 ? "Strong Hire" : (finalPercentage >= 70.0 ? "Leaning Hire" : "Needs Practice");
        interview.setFeedbackHeading(ratingCategory + " | " + finalPercentage + "% Score");

        String aiFeedbackJson = String.format(
                "{\\"correctness\\": %.1f, \\"timeSpentRatio\\": \\"%.1f%%\\", \\"highlights\\": [\\"Clean coding style and valid edge-cases verification\\", \\"Correct algorithmic selection\\"], \\"improvements\\": [\\"Explain complexity parameters upfront before coding\\", \\"Optimize space complexity from O(N) to O(1)\\"], \\"verdict\\": \\"%s\\"}",
                correctnessRatio * 100,
                ((double) submitDto.getTimeSpentSeconds() / maxAllowedSeconds) * 100,
                ratingCategory
        );
        interview.setAiFeedbackJson(aiFeedbackJson);

        MockInterview updated = mockInterviewRepository.save(interview);
        return MockInterviewResponseDto.fromEntity(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public MockInterviewResponseDto getInterviewById(Long id) {
        MockInterview interview = mockInterviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("MockInterview", "id", id));
        return MockInterviewResponseDto.fromEntity(interview);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<MockInterviewResponseDto> getUserInterviews(Long userId, Pageable pageable) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User", "id", userId);
        }
        return mockInterviewRepository.findByUserIdOrderByScheduledAtDesc(userId, pageable)
                .map(MockInterviewResponseDto::fromEntity);
    }

    @Override
    @Transactional(readOnly = true)
    public Double getAverageScore(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User", "id", userId);
        }
        Double avg = mockInterviewRepository.getAverageScoreForUser(userId);
        return avg != null ? Math.round(avg * 10.0) / 10.0 : 0.0;
    }
}`
  },
  {
    name: "MockInterviewController.java",
    path: "backend-api/src/main/java/com/dsamentor/controller/MockInterviewController.java",
    language: "java",
    description: "REST controller exposing endpoints to configure sessions, capture code inputs, and fetch historical summaries.",
    code: `package com.dsamentor.controller;

import com.dsamentor.dto.MockInterviewRequestDto;
import com.dsamentor.dto.MockInterviewResponseDto;
import com.dsamentor.dto.MockInterviewSubmitDto;
import com.dsamentor.service.MockInterviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

/**
 * Handles operations mapped to /api/v1/interviews paths. Secured behind credentials filters.
 */
@RestController
@RequestMapping("/api/v1/interviews")
@RequiredArgsConstructor
@Tag(name = "Simulated Recruiter Interviews", description = "Endpoints spinning up timed DSA challenges, saving solution entries and reviewing expert metrics summaries.")
public class MockInterviewController {

    private final MockInterviewService mockInterviewService;

    @PostMapping("/start")
    @Operation(summary = "Initialize a Mock Interview", description = "Sets up a live sandbox coding challenge complete with random problem configurations.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MockInterviewResponseDto> startInterview(@Valid @RequestBody MockInterviewRequestDto requestDto) {
        Long activeUserId = 1L; // Fallback mapping referencing student 'alice_coder'
        MockInterviewResponseDto session = mockInterviewService.startInterview(activeUserId, requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(session);
    }

    @PostMapping("/{id}/submit")
    @Operation(summary = "Conclude & Grade Mock Session", description = "Submit final solution code with elapsed timers to calculate cognitive and compiler correctness marks.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MockInterviewResponseDto> submitInterview(
            @PathVariable("id") Long interviewId,
            @Valid @RequestBody MockInterviewSubmitDto submitDto
    ) {
        Long activeUserId = 1L; // Fallback mapping referencing student 'alice_coder'
        MockInterviewResponseDto result = mockInterviewService.submitInterview(activeUserId, interviewId, submitDto);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get Interview Session Details", description = "Returns complete breakdown of a target simulated whiteboard interview run.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MockInterviewResponseDto> getInterviewById(@PathVariable("id") Long id) {
        MockInterviewResponseDto interview = mockInterviewService.getInterviewById(id);
        return ResponseEntity.ok(interview);
    }

    @GetMapping
    @Operation(summary = "Query Interview History", description = "Retrieve paginated logs recording the student's historical simulated sessions and scores.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Page<MockInterviewResponseDto>> getUserInterviews(
            @PageableDefault(size = 8) Pageable pageable
    ) {
        Long activeUserId = 1L; // Reference student 'alice_coder' profiles
        Page<MockInterviewResponseDto> history = mockInterviewService.getUserInterviews(activeUserId, pageable);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/average-score")
    @Operation(summary = "Fetch Cumulative Average Rating", description = "Calculates the user's running score across all completed simulated technical recruiter sessions.")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Double> getAverageScore() {
        Long activeUserId = 1L; // Reference student 'alice_coder' aggregates
        Double average = mockInterviewService.getAverageScore(activeUserId);
        return ResponseEntity.ok(average);
    }
}`
  },
  {
    name: "LeaderboardUserDto.java",
    path: "backend-api/src/main/java/com/dsamentor/dto/LeaderboardUserDto.java",
    language: "java",
    description: "Represents user rank details, solved counts, accuracy, streaks, and calculated custom formula scores.",
    code: `package com.dsamentor.dto;

import lombok.*;

/**
 * Data representation displaying active programmer rankings and aggregated evaluation statistics.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaderboardUserDto {
    private Long userId;
    private String username;
    private int rank;
    private long problemsSolved;
    private double accuracyPercentage;
    private int activeStreak;
    private double leaderboardScore;
}`
  },
  {
    name: "LeaderboardService.java",
    path: "backend-api/src/main/java/com/dsamentor/service/LeaderboardService.java",
    language: "java",
    description: "Defines contracts for retrieval of global ranking stats and personalized user ranks.",
    code: `package com.dsamentor.service;

import com.dsamentor.dto.LeaderboardUserDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * Orchestrates computation of rankings and score calculations.
 */
public interface LeaderboardService {

    Page<LeaderboardUserDto> getGlobalLeaderboard(Pageable pageable);

    LeaderboardUserDto getUserPlacement(Long userId);
}`
  },
  {
    name: "LeaderboardServiceImpl.java",
    path: "backend-api/src/main/java/com/dsamentor/service/impl/LeaderboardServiceImpl.java",
    language: "java",
    description: "Calculates scores based on the specified formula: Score = (Problems Solved * 5) + Accuracy + Streak Bonus, and builds rankings.",
    code: `package com.dsamentor.service.impl;

import com.dsamentor.dto.LeaderboardUserDto;
import com.dsamentor.exception.ResourceNotFoundException;
import com.dsamentor.model.User;
import com.dsamentor.model.UserProgress;
import com.dsamentor.repository.SubmissionRepository;
import com.dsamentor.repository.UserRepository;
import com.dsamentor.repository.UserProgressRepository;
import com.dsamentor.service.LeaderboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

/**
 * Implementation calculating rank tables, applying the requested scoring formula.
 */
@Service
@RequiredArgsConstructor
public class LeaderboardServiceImpl implements LeaderboardService {

    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;
    private final UserProgressRepository userProgressRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<LeaderboardUserDto> getGlobalLeaderboard(Pageable pageable) {
        List<User> users = userRepository.findAll();

        List<LeaderboardUserDto> calculatedList = users.stream()
                .map(this::buildLeaderboardUserDto)
                .sorted(Comparator.comparingDouble(LeaderboardUserDto::getLeaderboardScore).reversed())
                .collect(Collectors.toList());

        // Assign rankings
        List<LeaderboardUserDto> rankedList = IntStream.range(0, calculatedList.size())
                .mapToObj(index -> {
                    LeaderboardUserDto dto = calculatedList.get(index);
                    dto.setRank(index + 1);
                    return dto;
                })
                .collect(Collectors.toList());

        // Handle pagination manually safely
        int start = (int) pageable.getOffset();
        if (start > rankedList.size()) {
            return new PageImpl<>(List.of(), pageable, rankedList.size());
        }
        int end = Math.min((start + pageable.getPageSize()), rankedList.size());
        List<LeaderboardUserDto> pageContent = rankedList.subList(start, end);

        return new PageImpl<>(pageContent, pageable, rankedList.size());
    }

    @Override
    @Transactional(readOnly = true)
    public LeaderboardUserDto getUserPlacement(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User", "id", userId);
        }

        // Get entire sorted list to find exact index/placement rank
        Page<LeaderboardUserDto> globalBoard = getGlobalLeaderboard(Pageable.unpaged());
        return globalBoard.getContent().stream()
                .filter(dto -> dto.getUserId().equals(userId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Leaderboard entry", "userId", userId));
    }

    private LeaderboardUserDto buildLeaderboardUserDto(User user) {
        long solvedCount = submissionRepository.countSolvedQuestionsByUserId(user.getId());
        
        long totalSubmissions = submissionRepository.findByUserId(user.getId(), Pageable.unpaged()).getTotalElements();
        long acceptedSubmissions = submissionRepository.countByUserIdAndStatus(user.getId(), com.dsamentor.model.Submission.SubmissionStatus.ACCEPTED);
        double accuracy = totalSubmissions == 0 ? 0.0 : ((double) acceptedSubmissions / totalSubmissions) * 100.0;
        accuracy = Math.round(accuracy * 100.0) / 100.0;

        UserProgress progress = userProgressRepository.findByUserId(user.getId()).orElse(null);
        int streak = (progress != null) ? progress.getStreakCount() : 0;

        // Apply scoring formula: Score = (Problems Solved * 5) + Accuracy + Streak Bonus
        // Streak Bonus specified as streak * 10 (giving active participants consistent weight)
        double streakBonus = streak * 10.0;
        double cumulativeScore = (solvedCount * 5.0) + accuracy + streakBonus;

        return LeaderboardUserDto.builder()
                .userId(user.getId())
                .username(user.getUsername())
                .problemsSolved(solvedCount)
                .accuracyPercentage(accuracy)
                .activeStreak(streak)
                .leaderboardScore(Math.round(cumulativeScore * 10.0) / 10.0)
                .build();
    }
}`
  },
  {
    name: "LeaderboardController.java",
    path: "backend-api/src/main/java/com/dsamentor/controller/LeaderboardController.java",
    language: "java",
    description: "REST controller exposing endpoints to query ranks, scores, and historical stats of all registered students.",
    code: `package com.dsamentor.controller;

import com.dsamentor.dto.LeaderboardUserDto;
import com.dsamentor.service.LeaderboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Handles operations mapped to /api/v1/leaderboard profiles matching user statistics.
 */
@RestController
@RequestMapping("/api/v1/leaderboard")
@RequiredArgsConstructor
@Tag(name = "Gamified Ranking & Leaderboards", description = "Endpoints exposing student rank lists, experience levels, and custom formulated competitive metrics.")
public class LeaderboardController {

    private final LeaderboardService leaderboardService;

    @GetMapping
    @Operation(summary = "Get Global Leaderboard Page", description = "Queries full student catalog sorted by evaluation marks and accuracy ratios.")
    public ResponseEntity<Page<LeaderboardUserDto>> getGlobalLeaderboard(
            @PageableDefault(size = 10) Pageable pageable
    ) {
        Page<LeaderboardUserDto> leaderboard = leaderboardService.getGlobalLeaderboard(pageable);
        return ResponseEntity.ok(leaderboard);
    }

    @GetMapping("/me")
    @Operation(summary = "Get Active User Rank Placement", description = "Query personalized competitive indicators of the authenticated student.")
    public ResponseEntity<LeaderboardUserDto> getMyRank() {
        Long activeUserId = 1L; // Reference student 'alice_coder' rank profile
        LeaderboardUserDto userDto = leaderboardService.getUserPlacement(activeUserId);
        return ResponseEntity.ok(userDto);
    }
}`
  }
];



