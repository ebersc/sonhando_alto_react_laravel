FROM php:8.4-apache

# Argumentos de Build para bater com o UID/GID do usuário do Podman no Host
ARG USER_ID=1000
ARG GROUP_ID=1000

# Instala dependências do sistema, Node.js (v20 LTS) e bibliotecas do PostgreSQL
RUN apt-get update && apt-get install -y --no-install-recommends \
    libpq-dev \
    libicu-dev \
    libzip-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    git \
    curl \
    gnupg \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

# Instala e habilita as extensões do PHP necessárias para Laravel + PostgreSQL
RUN docker-php-ext-configure intl \
    && docker-php-ext-install -j$(nproc) \
    pdo \
    pdo_pgsql \
    pgsql \
    intl \
    zip \
    bcmath \
    mbstring \
    xml \
    opcache

# Habilita o mod_rewrite do Apache
RUN a2enmod rewrite

# Configura a porta e escuta do Apache para rodar sem necessidade de root (Podman)
RUN sed -i 's/80/8080/g' /etc/apache2/ports.conf /etc/apache2/sites-available/*.conf

# Aponta o DocumentRoot para a pasta /public do Laravel
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf \
    && sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/conf-available/*.conf

# Instala o Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/bin --filename=composer

# Cria usuário não-root para sincronizar permissões no Podman
RUN groupadd -g ${GROUP_ID} laraveluser \
    && useradd -u ${USER_ID} -g laraveluser -m -s /bin/bash laraveluser \
    && chown -R laraveluser:laraveluser /var/www/html /var/log/apache2 /var/run/apache2

WORKDIR /var/www/html

# Copia apenas as definições de pacotes primeiro
COPY --chown=laraveluser:laraveluser composer.json composer.lock ./
COPY --chown=laraveluser:laraveluser package.json package-lock.json ./

# Instala as dependências (ficará em cache se nada mudar nesses arquivos)
RUN composer install --no-scripts --no-autoloader
RUN npm install

# Agora copia o restante do código fonte
COPY --chown=laraveluser:laraveluser . .

# Finaliza o autoload do composer
RUN composer dump-autoload --optimize

USER laraveluser

EXPOSE 8080