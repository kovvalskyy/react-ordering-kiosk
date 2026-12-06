# Kiosk samoobsługowy w React

[English](README.md)

Interfejs kiosku gastronomicznego, który prowadzi od wyboru produktu do potwierdzenia zamówienia. Płatność i odbiór są symulowane w przeglądarce.

![Potwierdzenie zamówienia w kiosku](docs/kiosk-demo.png)

## Kontekst i wkład

Projekt uczelniany z tworzenia interfejsów webowych. Wkład autora obejmował konfigurator produktów, koszyk i proces składania zamówienia oraz polską i angielską wersję interfejsu w React.

## Co robi aplikacja

- Wyświetla kategorie i produkty oraz umożliwia filtrowanie katalogu.
- Pozwala skonfigurować wariant produktu, składniki i dodatki.
- Obsługuje koszyk, zmianę liczby produktów i kody promocyjne.
- Prowadzi przez wybór płatności i odbioru do podsumowania z numerem zamówienia.
- Udostępnia interfejs w języku polskim i angielskim.

## Technologie

- **React i React Router** obsługują widoki, nawigację i stan zamówienia.
- **Vite** uruchamia serwer deweloperski i przygotowuje wersję produkcyjną.
- **Sass** odpowiada za style, a lokalne pliki **JSON** zawierają katalog i kody promocyjne.

## Uruchomienie lokalne

Potrzebujesz Node.js w wersji obsługiwanej przez Vite (`^20.19.0 || >=22.12.0`) i npm. Polecenia uruchom w PowerShellu, w katalogu projektu.

```powershell
npm.cmd ci
npm.cmd run dev
```

Otwórz [http://localhost:5173](http://localhost:5173/).

## Scenariusz demo

1. Wybierz kategorię **Burgery**, a następnie **Classic Burger**.
2. Skonfiguruj produkt i kliknij **Dodaj do koszyka**.
3. Otwórz koszyk i wybierz **Przejdź do finalizacji**.
4. Wybierz przykładową metodę płatności i typ odbioru. Kliknij **Dalej**.
5. Sprawdź numer zamówienia i podsumowanie na ekranie potwierdzenia.

![Konfigurator burgera z podwójnym wariantem, bez cebuli i z bekonem oraz przeliczoną ceną](docs/screenshots/burger-configurator.png)

## Testy

Zainstaluj zależności i Chromium, a następnie uruchom testy Playwright w katalogu projektu.

```powershell
npm.cmd ci
npm.cmd exec -- playwright install chromium
npm.cmd test
```

Playwright buduje aplikację pod ścieżkę GitHub Pages i uruchamia podgląd na porcie `4174`. Testy obejmują dwa kolejne zamówienia, przeliczanie ceny po konfiguracji produktu oraz zachowanie formularza po dwóch poprawnych kodach i błędnym kodzie.

## Wdrożenie

Zbuduj projekt i uruchom lokalny podgląd:

```powershell
npm.cmd run build
npm.cmd run preview
```

Pliki do publikacji są w `dist/`. Jeśli hostujesz aplikację w głównej ścieżce domeny, skonfiguruj przekierowanie tras aplikacji do `index.html`. Dla GitHub Pages w ścieżce repozytorium zbuduj projekt z odpowiednią ścieżką bazową:

```powershell
npm.cmd run build -- --base=/react-ordering-kiosk/
```

Opublikuj zawartość `dist/`. Ten wariant używa adresów z `#`, więc odświeżanie ekranów nie wymaga dodatkowych przekierowań. Jeśli repozytorium ma inną nazwę, dostosuj wartość `--base`.
