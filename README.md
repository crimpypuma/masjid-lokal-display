# Bergsjöns moské – Prayer Display Screen

'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

In the Name of Allah the Merciful, the Compassionate.

A prayer time display screen for Bergsjöns moské, Nebulosagatan 18, Göteborg. The screen alternates between Swedish and Arabic. A full timetable is at `/calendar`.

## Mosque details and prayer times

Everything is in [`data/mosque.json`](data/mosque.json). Edit the file, commit and redeploy.

|FIELD|WHAT IT IS|
|-|-|
|`metadata`|Name, address, website and logo. The website and logo are hidden while empty. For a logo, put the image in `public/` and set `logo_url` to its path, such as `/logo.png`.|
|`jamaah_minutes_after_adhan`|Minutes between each adhan and its jama'ah. Currently Fajr 10, Dhuhr 10, Asr 10, Maghrib 5, Isha 0.|
|`days`|One line per date: `"YYYY-MM-DD": [Fajr, Shuruk, Dhohr, Asr, Magrib, Ishaa]`, as adhan times in 24-hour Swedish local time.|

On Fridays, Jumu'ah is shown at the time of the Dhuhr adhan.

### Timetable coverage

**The timetable covers 1 November to 31 December 2026. Add 2027 before the end of December.** From a date that has no entry, the screen says the prayer times are missing. It never substitutes another day.

The times were typed in from the monthly timetables published by [Islamiska Sunni Centret](https://sunnicentret.se/bonetidstabell/) in Göteborg. Compare any new entries with the published table before using them.

## Settings

All settings are optional environment variables. Redeploy after changing any of them.

|KEY|DEFAULT|DESCRIPTION|
|-|-|-|
|MOSQUE_TIMEZONE|Europe/Stockholm|Time zone that decides which day's times are shown. The clock and blackout follow the time zone of the screen's device|
|LANGUAGE_ROTATION_TIME|15|Seconds before the screen switches between Swedish and Arabic|
|BLACKOUT_PERIOD|13|Minutes the screen dims from the start of each daily jama'ah (not on small screens)|
|UPCOMING_PRAYER_DAY|3|How many upcoming days are shown in the sliding section|
|SLIDE_TRANSITION_TIME|7|Seconds each slide shows for in the sliding section|

## Dev set up

```sh
npm install
```

```sh
npm run dev
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fcrimpypuma%2Fmasjid-lokal-display&project-name=masjid-lokal-display&repository-name=masjid-lokal-display)

The button creates a new copy of this repository. If the screen is already deployed from this repository, push your changes instead.

After deploying, check the screen on the TV it will run on. The layout is designed for 1080p Full HD.

## Raspberry Pi Setup

Raspberry Pi (RPI) is an easy way to get the screen running, the screen doesn't need too much power - a lightweight computer like an RPI is enough.

You can buy one from the official suppliers: https://www.raspberrypi.com/products/

We recommend you buy a case with a fan or some heat-cooling solution - the screen will run all day so it's good to have a good cooling solution.

### RPI set up steps

These steps are for the LXDE desktop. Newer Raspberry Pi OS releases use a different desktop, where this autostart file may have no effect.

0. Install [Raspberry Pi OS](https://www.raspberrypi.com/software/) on the SD Card
1. Install [chromium-browser](https://www.chromium.org/getting-involved/download-chromium) - **Do this step only if you do not have Chromium**
2. Open Terminal
3. `cd .config`
4. `sudo mkdir -p lxsession/LXDE-pi`
5. `sudo nano lxsession/LXDE-pi/autostart`
6. Make sure the file contains the following lines:

```sh
@lxpanel --profile LXDE-pi
@pcmanfm --desktop --profile LXDE-pi
point-rpi
@chromium-browser --noerrdialogs --noerrors --disable-session-crashed-bubble --disable-features=InfiniteSessionRestore --disable-infobars --start-fullscreen --start-maximized --app=https://YOUR-SCREEN-URL
```

(replace `https://YOUR-SCREEN-URL` with your URL)

7. `sudo reboot`
8. Once it reboots, it should start with start-up to your screen automatically.

## Credits

Forked from [MosqueOS/Mosque-Prayer-Display-Screen](https://github.com/MosqueOS/Mosque-Prayer-Display-Screen), which was open-sourced as a form of sadaqah jariyah. It supersedes the [original Mosque-Screen](https://github.com/Mosque-Screens/Mosque-Screen), whose [contributors](https://github.com/Mosque-Screens/Mosque-Screen#contributors-wall-of-fame) deserve thanks.
