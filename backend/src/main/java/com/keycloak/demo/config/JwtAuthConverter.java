package com.keycloak.demo.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimNames;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;

import java.util.Collection;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Configuration
public class JwtAuthConverter implements Converter<Jwt, AbstractAuthenticationToken> {
    private final JwtGrantedAuthoritiesConverter jwtGrantedAuthoritiesConverter =
            new JwtGrantedAuthoritiesConverter();

    @Value("${principle-attribute=name}")
    private String principleAttributeName;

    @Override
    public AbstractAuthenticationToken convert(@NonNull Jwt jwt) {
        Collection<GrantedAuthority> grantedAuthorities = jwtGrantedAuthoritiesConverter.convert(jwt);

        Collection<? extends GrantedAuthority> authorities = Stream.concat(
                grantedAuthorities.stream(),
                extractJwtRoles(jwt).stream()
        ).collect(Collectors.toSet());
        return new JwtAuthenticationToken(jwt, authorities, getPrincipleClaimName(jwt));
    }

    private String getPrincipleClaimName(Jwt jwt) {
        String claimName = JwtClaimNames.SUB;
        if (principleAttributeName != null){
            claimName = principleAttributeName;
        }
        return jwt.getClaim(claimName);
    }

    private Collection<? extends GrantedAuthority> extractJwtRoles(Jwt jwt){
        Map<String, Object> resourceAccess;
        Collection<String> resourceRoles;

        if(jwt.getClaim("realm_access") == null){
            return Set.of();
        }
        resourceAccess = jwt.getClaim("realm_access");

        if(resourceAccess.get("roles") == null){
            return Set.of();
        }
        resourceRoles = (Collection<String>) resourceAccess.get("roles");

        Set<GrantedAuthority> grantedAuthorities = resourceRoles.stream().map(
                role -> new SimpleGrantedAuthority("ROLE_" + role)
        ).collect(Collectors.toSet());
        return grantedAuthorities;
    }
}
