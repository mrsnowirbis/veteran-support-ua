# Подготовка собственных доменов

Аудит: 15 октября 2026, main `faf19ef`. Это план подготовки, а не разрешение
на переключение. NS, DS/DNSSEC, production Custom domains, переменные Pages
и действующие правила маршрутизации этой задачей не изменены.

## Адреса и текущий доступ

| Назначение | Адрес для DNS, Cloudflare и команд |
| --- | --- |
| Основной: реабілітація.org | `xn--80aaco6a0as7a0f1cbd.org` |
| Дополнительный: реабілітація.укр | `xn--80aaco6a0as7a0f1cbd.xn--j1amh` |
| Действующий сайт и резервный адрес | `https://veteran-support-ua.pages.dev/` |
| Действующая CMS | `https://veteran-support-ua.pages.dev/admin/` |

IDN получены программно через .NET IdnMapping и Node domainToASCII;
проверено обратное преобразование. В настройках использовать ASCII-имена.
Регистрации в Imena.ua сохраняются; перенос регистратора не требуется.
По информации владельца домены оплачены до сентября 2027 и не обслуживают
действующие сайт, почту или другие сервисы. Дату оплаты из аккаунта не проверяли.

После входа владельца доступ к Dashboard подтвержден. В аккаунте существующего
Pages-проекта созданы две зоны на Free с ручным заполнением DNS. До подготовки
зон в аккаунте не было. Полномочия создания зон и сохранения черновиков правил
подтверждены выполненными действиями; полный состав ролей не проверялся.
Авторизованный Cloudflare API по-прежнему не настроен: стандартные переменные
авторизации и конфигурации Wrangler не найдены. Новые токены не создавались,
браузерные учетные данные не извлекались.

| Зона | Реально назначенные Cloudflare NS |
| --- | --- |
| `xn--80aaco6a0as7a0f1cbd.org` | `bruce.ns.cloudflare.com`, `jade.ns.cloudflare.com` |
| `xn--80aaco6a0as7a0f1cbd.xn--j1amh` | `bruce.ns.cloudflare.com`, `jade.ns.cloudflare.com` |

NS прочитаны отдельно в каждой зоне. Зоны пока не активны: список Domains
показывает **Invalid nameservers**, Overview — ожидание делегации. Это ожидаемо:
старые NS у регистратора не менялись. Zone ID .org:
`404feb104263216d8c624273d50e9ded`; .укр:
`ace8bdeaf7da542d05cffe95b94727a9`.

Обе DNS-зоны пока **без пользовательских записей**, DNSSEC не включен. Не менять
NS сейчас: перед делегацией нужно согласовать и подготовить маршрутизацию.
У .укр Universal SSL включен по умолчанию, но Edge Certificates пока показывает
**No certificates**; рабочий HTTPS еще не подтвержден.

Сохранены два Single Redirect через **Save as Draft**, оба **Disabled**, по
**0 active** в каждой зоне. Параметры path/query и статусы проверены в UI:

| Зона | Черновик | Статус и действие |
| --- | --- | --- |
| .укр | Primary domain 301 - preserve path and query | Disabled; apex/www → HTTPS .org, 301, путь и query сохранены |
| .org | CMS admin 302 to existing pages.dev origin | Disabled; только `/admin` и `/admin/…` → pages.dev, 302, путь и query сохранены |

Точные выражения приведены ниже. Ни один черновик не включался; production
Custom domains и build variables Pages не изменялись. Не нажимать Deploy/Enable
до отдельного подтверждения переключения.

Не использовать примерные NS, серверы другой зоны или старые HostSila как
Cloudflare NS. Даже зоны одного аккаунта могут получить разные пары.

## Публичный DNS

Проверены NS, SOA, A, AAAA, CNAME, MX, TXT, CAA, DS и DNSKEY через Google и
Cloudflare DNS-over-HTTPS; дополнительно A/AAAA/CNAME для `www`. DS запрошены
также у серверов родительских зон. NS .org подтверждены официальным RDAP
реестра, найденным через IANA bootstrap. Это не полный экспорт зоны: DNS
нельзя перечислить целиком обычными запросами.

| Проверка | реабілітація.org | реабілітація.укр |
| --- | --- | --- |
| NS | RDAP: `master.hostsila.com`, `slave.hostsila.net`, `slave2.hostsila.com`, `slave3.hostsila.net` | `master.hostsila.com`, `slave.hostsila.net` |
| Работоспособность | Оба резолвера: SERVFAIL; Google сообщает отказ старых NS, Cloudflare — REFUSED / lame delegation | Ответы получены, TTL основных записей 3600 |
| A | Не установлен из-за SERVFAIL | `217.22.6.69` |
| AAAA / CNAME | Не установлены из-за SERVFAIL | Не обнаружены на apex |
| MX | Не установлен из-за SERVFAIL | `10 mail.xn--80aaco6a0as7a0f1cbd.xn--j1amh.` |
| TXT | Не установлен из-за SERVFAIL | `v=spf1 a mx ip4:217.22.6.69 ~all` |
| CAA | Не установлен из-за SERVFAIL | Не обнаружен на apex |
| DS | Не обнаружен; RDAP `delegationSigned: false` | Не обнаружен |
| DNSKEY | Не установлен из-за SERVFAIL | Не обнаружен |
| www | SERVFAIL | A `217.22.6.69`; AAAA/CNAME не обнаружены |

Отсутствие ответа при SERVFAIL не означает отсутствия записей. Старые MX/SPF
у .укр существуют, хотя владелец подтвердил отсутствие используемой почты.
Не импортировать их автоматически в новую чистую зону как действующий сервис.
Перед переключением сохранить экспорт/скриншоты обеих зон из HostSila/Imena,
включая неизвестные публичному аудиту записи .org.

## Аудит приложения и подготовленный код

- Astro `site`, canonical, `og:url`, URL OG-изображения и sitemap сейчас
  используют `https://example.invalid`. Это подтверждено в production.
- В `astro.config.mjs` подготовлен `SITE_URL` с прежним fallback. Пока
  переменная отсутствует, адреса сборки не меняются. Не задавать ее до готовности
  основного домена и HTTPS. Автоматически использовать URL preview нельзя.
- Внутренние ссылки и media используют относительные пути; жестко заданный
  публичный pages.dev-хост в исходниках страниц не обнаружен. Внешние ссылки
  на видео/Facebook не требуют замены. Адрес OAuth Worker в Decap намеренный.
- `noindex, nofollow` сохраняется. Подключение домена не равно разрешению
  индексации. Отдельно согласовать поисковый запуск; robots.txt, который сейчас
  отдает Cloudflare, не заменяет meta robots.
- Decap: GitHub repo/branch, Open Authoring, editorial workflow, пять коллекций;
  `/admin/` и config отвечают 200/no-store. CSP публичных страниц и отдельная
  политика admin сохраняются.
- OAuth Worker принимает только `SITE_ORIGIN=https://veteran-support-ua.pages.dev`.
  Проверка `/auth`: pages.dev → 302 на GitHub с прежним callback; новый .org → 400.
  Полный пользовательский вход в этой задаче не выполнялся. Не менять единственный
  SITE_ORIGIN на новый домен: это нарушит вход с pages.dev.
- Действующий `_redirects` содержит только два точных 302 для удаленного CMS
  теста `/podii/temp-cms-test-event[/]` → `/podii`. Не трогать их в миграции.
  Нет catch-all или общего редиректа pages.dev на новый домен.
- Pages остается существующим проектом `veteran-support-ua`, production `main`.
  Не создавать новый проект, не отключать pages.dev, не менять OAuth/Worker,
  CSP, GitHub App, build-команду и DNS старого хостинга на этапе подготовки.
  Dashboard подтверждает успешный production deployment `40619d04-d7ec-4f0b-bed6-594da2cfc76e`
  из main `faf19ef`. Custom domains отсутствуют. Build: `npm run build`, output
  `dist`, root пустой; automatic deployments включены. В production только
  текстовые переменные `ASTRO_TELEMETRY_DISABLED=1`, `NODE_VERSION=24.19.0`,
  `SHOW_DEMO_CONTENT=false`; `SITE_URL` отсутствует. Настройки не изменены.

## Порядок подготовки и переключения

1. **Зоны подготовлены, делегация прежняя.** Выполнено в Dashboard:
   Domains → Add domain → Connect a domain, каждый apex введен в ASCII,
   выбран Free и Manual entry. Старые записи не импортировались; Bot Preference
   Sync при создании выключен, блокирование crawlers не добавлялось.
   Назначенные NS внесены в таблицу выше. Повторно создавать зоны не нужно.
   До подтверждения не менять NS/DS/production-домены и не включать правила.
   Если используется API, нужны права чтения аккаунта/Pages/зон/DNS/SSL;
   для дальнейших согласованных действий — редактирование зон/DNS, запись
   Pages (в API: Pages Write) и редактирование Dynamic URL Redirects.
   Секреты вводить в защищенной среде, не в Git/chat.

2. **Записи и правила на согласование.** Для основного apex планируется
   Custom domain существующего Pages-проекта и CNAME на
   `veteran-support-ua.pages.dev` с flattening Cloudflare. Обязательно пройти
   Pages → Custom domains → Set up a domain; одного ручного CNAME недостаточно.
   Не менять текущий production domains list до отдельного подтверждения.
   Удалить конфликтующие старые A/AAAA только в новой зоне в согласованное окно.
   CAA проверить заново; при отсутствии ограничений дополнительные CAA не нужны.
   Если они ограничивают CA, сначала согласовать корректировку для выдачи TLS.
   Не копировать IP Cloudflare Pages вручную в A-записи.

3. **Подготовить .укр как redirect-only зону.** Ее не обязательно подключать
   вторым Pages Custom domain: Cloudflare DNS + Universal SSL + Single Redirect
   достаточно. После согласования: proxied A `@` → `192.0.2.1`, TTL Auto;
   для существующего варианта www такой же proxied A `www` → `192.0.2.1`.
   Это документированный Cloudflare placeholder, а не IP сервера сайта.
   Черновик уже сохранен через Rules → Create rule → Redirect Rule →
   **Save as Draft**. Не создавать дубликат; пока не Deploy/Enable. Правило:

   ```text
   Match:
   http.host in {"xn--80aaco6a0as7a0f1cbd.xn--j1amh" "www.xn--80aaco6a0as7a0f1cbd.xn--j1amh"}

   Type: Dynamic
   Target expression:
   concat("https://xn--80aaco6a0as7a0f1cbd.org", http.request.uri.path)

   Status: 301
   Preserve query string: Enabled
   ```

   Без фильтра по схеме правило охватывает HTTP и HTTPS. Не добавлять query
   вручную в expression: его сохранение делает отдельная настройка.
   Перед Deploy проверить существующие Redirect/Page/Bulk Rules и порядок.
   Не применять правило ко всему аккаунту или к pages.dev. Если www .org тоже
   потребуется, подготовить отдельный явно согласованный редирект на основной apex.

4. **Сохранить CMS на прежнем origin.** На первом этапе пользоваться
   `https://veteran-support-ua.pages.dev/admin/`. В зоне основного домена
   уже сохранен отдельный draft Single Redirect для admin, чтобы посетитель
   нового домена не попадал на панель с неработающим OAuth:

   ```text
   Match:
   (http.host eq "xn--80aaco6a0as7a0f1cbd.org" and
     (http.request.uri.path eq "/admin" or starts_with(http.request.uri.path, "/admin/")))

   Type: Dynamic
   Target: concat("https://veteran-support-ua.pages.dev", http.request.uri.path)
   Status: 302
   Preserve query string: Enabled
   ```

   302 здесь временный; требуемый .укр → .org остается 301. Draft выключен;
   включать только в подтвержденное окно. Hash Decap не передается HTTP-серверу;
   проверить его сохранение браузером при переходе. Новая прямая OAuth-авторизация
   с .org потребует отдельного изменения брокера с проверкой origin/session;
   она не входит в этот PR. GitHub callback и секреты пока не менять.

5. **Получить отдельное подтверждение владельца.** До него не менять NS,
   DS/DNSSEC, production Custom domains, переменные Pages и не включать правила.
   Согласовать реальные NS из таблицы, записи, два draft-правила и окно работ.
   Сначала подключать .org; дополнительный домен переключать после его проверки.
   Перед заменой NS заполнить соответствующую пустую зону: для .org пройти
   Pages Custom domains, когда это позволяет UI; для .укр добавить согласованные
   proxied A. Если привязка Pages требует Active, сначала согласовать и подготовить
   нужную DNS-запись, затем после активации сразу завершить привязку Pages.
   Без записи/привязки новые NS еще не дадут работающий сайт.

6. **DNSSEC и Imena.ua в подтвержденное окно.** Повторить DS-запросы обоих
   доменов. Сейчас DS не найден, поэтому отключать/удалять нечего по данным
   публичного аудита. Проверить также панель регистратора. Если старый DS
   появился, после отдельного подтверждения удалить его у регистратора,
   дождаться истечения его TTL и отрицательных ответов от резолверов; только
   затем менять NS. Не выключать подпись старой зоны при еще закэшированном DS.
   В Imena.ua открыть карточку конкретного домена и изменение NS/делегации,
   а не редактор A/MX/TXT. Названия пунктов текущей панели в аккаунте не проверены.
   Заменить весь старый набор на **точно назначенные этой зоне Cloudflare NS**,
   не смешивать их с HostSila. Повторить отдельно для второго домена после .org.
   Не менять регистратора, владельца и оплаченный срок регистрации.

7. **Активация и HTTPS.** Дождаться Zone status Active и подтверждения новой
   делегации публичными резолверами; учитывать TTL, статус Pending не считать
   успехом. В существующем Pages-проекте пройти подключение .org в согласованное
   окно (если UI требует Active, выполнить этот шаг после активации зоны).
   Проверить созданный Pages CNAME и статус Custom domain Active. Дождаться
   действующего сертификата для .org; для .укр отдельно дождаться Universal SSL
   Active в SSL/TLS → Edge Certificates. HTTPS-редирект не обходит необходимость
   TLS-сертификата на исходном .укр. Не обходить предупреждения сертификатов,
   не включать HSTS preload/includeSubDomains в рамках миграции.

8. **Включение адресов и контроль.** После подтвержденного HTTPS основного
   домена включить согласованный admin 302. Убедиться, что основная страница
   .org и вложенные страницы доступны. Только теперь после review/разрешения
   merge этого PR задать в **production** Pages `SITE_URL`:

   ```text
   https://xn--80aaco6a0as7a0f1cbd.org
   ```

   Пересобрать production из main, дождаться успешного deployment. В preview
   оставить SITE_URL отсутствующим. Эта переменная управляет только SEO URL;
   не является DNS-настройкой и не создает домен/сертификат. noindex пока сохранять.
   После успешных проверок .org и сертификата .укр включить согласованный 301.
   На .укр не оставлять origin-запросы к placeholder без работающего редиректа.

## Проверки после переключения

- NS каждого домена совпадают с назначенными серверами его Cloudflare-зоны.
  Для .org больше нет SERVFAIL. DS соответствует реальному состоянию DNSSEC.
  После стабилизации отдельно согласовать включение DNSSEC в Cloudflare и
  публикацию его нового DS в Imena.ua, если поддерживается зоной/регистратором.
- `https://реабілітація.org/` и `/pro-nas/` → 200, правильный сертификат,
  цепочка доверия и hostname. Проверить HTTP → HTTPS без циклов. Если требуется
  Always Use HTTPS, его изменение также согласовать в окно переключения.
- `http://реабілітація.укр/pro-nas/?utm_source=test&x=1` и HTTPS-вариант →
  **301**, Location `https://xn--80aaco6a0as7a0f1cbd.org/pro-nas/?utm_source=test&x=1`.
  Проверить root, вложенный путь, повторяющиеся query-параметры и percent-encoding;
  не ограничиваться финальным статусом после автоматического follow redirects.
  Проверить www .укр, если запись и соответствующий фильтр включены.
- После пересборки canonical, og:url/og:image, sitemap-index и sitemap-0 содержат
  только основной .org. На pages.dev контент продолжает отвечать 200, но SEO
  указывает основной домен. Не добавлять blanket redirect или Access на production pages.dev.
- Главная, Про нас, Події, Історії, Відновлення, Освіта, Кінотерапія и служебные
  страницы, картинки, CSS/JS, мобильное меню, Facebook/видеоссылки доступны.
  Дизайн/контент не меняются; отсутствие ошибок console/CSP проверять в браузере.
- `/admin/`, `/admin/index.html` и Decap hash-маршрут на новом домене уходят
  временным 302 на pages.dev. На pages.dev выполнить настоящий вход Admin и
  Editor, просмотреть все пять коллекций и preview ссылки. Публикацию/тестовые
  записи без отдельного разрешения не создавать. OAuth callback прежний,
  GitHub secrets/scopes и защита main сохранены.
- Проверить неизвестный URL → настоящая 404, текущий точный CMS-test 302,
  CSP и admin no-store. После успеха проверить оплату только доменов у Imena;
  старый хостинг отменять отдельно, когда он больше не нужен для отката/экспорта DNS.

## Откат

1. pages.dev и его CMS оставлять работающими на всех этапах; это готовый
   резервный адрес. При ошибке приложения вернуть последний успешный Pages
   deployment. Если SITE_URL уже переключали, удалить переменную и **пересобрать**
   либо вернуть прежний artifact: URL зашиты в статическую сборку.
2. Если DNS/TLS основного домена исправны, но Pages/custom-domain binding дает
   ошибку, после согласования можно временно направить основной host 302 на
   pages.dev с сохранением пути/query. Не удалять работающую зону ради этого.
3. Выключить новый 301 для .укр, если требуется, с пониманием, что браузеры уже
   могли его закэшировать; отключение не отменяет ранее сохраненные 301 мгновенно.
4. Для отката NS сохранить старые наборы из таблицы DNS и экспорт записей.
   Возврат NS занимает TTL и не мгновенный. **Старая .org уже отвечает SERVFAIL**:
   возврат ее четырех HostSila NS сам по себе не восстановит сайт. Сначала
   восстановить обслуживание зоны у старого провайдера либо продолжать
   использовать pages.dev, исправляя Cloudflare. Не обещать рабочий старый сайт.
5. Если к тому моменту добавили Cloudflare DS, перед уходом с его NS удалить DS
   в регистраторе, дождаться TTL, сохраняя подпись Cloudflare до его истечения.
   Старый DS возвращать только с соответствующими ключами и рабочей подписью
   старого провайдера. Все действия отката DNS/маршрутизации требуют согласования.

## Официальные источники

- [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/): apex-зона в том же аккаунте, подключение Pages и CAA.
- [Full setup](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/): создание зоны и назначение NS.
- [DNSSEC](https://developers.cloudflare.com/dns/dnssec/): DS/TTL при миграции и откате.
- [Redirect-only domain](https://developers.cloudflare.com/fundamentals/manage-domains/redirect-domain/): proxied placeholder и Dynamic Redirect с path/query.
- [Single Redirect draft](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/): Save as Draft и требование proxied DNS.
- [Astro site](https://docs.astro.build/en/reference/configuration-reference/#site): адреса canonical/sitemap.
