# Modern Comfort

A complete phone dashboard for Home Assistant, in one card. It **builds itself from your areas**: install it, add one card and your rooms, family, weather, lights, climate, speakers and appliances are there.

<p align="center">
  <img src="docs/light.png" width="260" alt="Day">
  <img src="docs/night.png" width="260" alt="Night">
  <img src="docs/room.png" width="260" alt="Room pop-up">
</p>

## What you get

- **Greeting and family.** "Good evening, Anna" with the date, the weather, and everyone's photo with home/away status.
- **Live weather animation.** Rain, snow, clouds, sun, fog, wind and storms, drawn softly in the top card.
- **House, Lights and Climate.** One tap shows everything that's on, with a "Turn off all lights" button.
- **Now playing.** A card for every speaker that is playing, with play/pause, skip and volume.
- **News headline.** The latest headline from Home Assistant's Feed Reader; tap it to open the article.
- **Right now.** Running dishwasher or washing machine (with progress and a Stop button), vacuum, irrigation and doors left open while nobody is home.
- **Rooms.** A card per area with its temperature over the last 8 hours. Tap a room for all its devices; tap the icon to switch the main light; press and hold to switch all its lights.
- **Night mode.** From sunset to sunrise the whole dashboard turns dark navy with faint stars.

Light enough for any phone: one file and no images to download. The animations only move and fade, so they are cheap to draw.

## Install

**HACS / Marketplace (recommended)**

1. In HACS (or **Settings → Marketplace** on Home Assistant 2026.11 and later), open the menu (⋮) → **Custom repositories**.
2. Paste `https://github.com/avibarilan/modern-comfort`, choose the type **Dashboard**, and click **Add**.
3. Find **Modern Comfort** and click **Download**. Reload the page when asked.

**Manual**

1. Download `dist/modern-comfort.js` and copy it to `/config/www/`.
2. **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/modern-comfort.js?v=1.0.0`, type **JavaScript module**. Change the `?v=` number after each update.

## Create the dashboard

1. **Settings → Dashboards → Add dashboard → New dashboard from scratch.** Name it (for example "Home") and open it.
2. Click the pencil, then **⋮ → Raw configuration editor**.
3. Replace everything with:

```yaml
views:
  - title: Home
    type: panel
    cards:
      - type: custom:modern-comfort
```

4. Save. That's it.

> On the phone app, set it as your default under **Settings → Companion app → Default dashboard**, or in your user profile.

## How it finds things

| What | Where it comes from |
|---|---|
| Rooms | Each **area** that has devices. Areas on a floor or with a label called *outside* / *garden*, or with a name like Garden, Yard, Patio or Balcony, go under **Gardens**. |
| Room temperature and humidity | Temperature and humidity sensors in the area (gardens use the weather). |
| Room light | A light group in the area switches all its lights; a light named *Main* or *Ceiling* (or the first one) sits on the room's icon. |
| Room pop-up | Every light, fan, AC/heater, TV, speaker, blind, vacuum, switch, camera, door and motion sensor in the area. Hidden, diagnostic and configuration entities are skipped. |
| Family | Every **person**. |
| Weather | `weather.home` / `weather.forecast_home`, or the first weather entity. |
| Speakers | Every media player that isn't a TV. The same speaker added twice (for example Google Cast and Music Assistant, with the same name) is shown once. |
| Appliances | Home Connect (Bosch, Siemens, Neff, Gaggenau) appliances with progress and Stop; a helper named *Washing Machine*, *Dryer* or *Dishwasher* shows while it is on. |
| News | The newest headline from the **Feed Reader** integration (Settings → Devices & services → Add integration → Feed Reader). |
| House | Shown when you have a helper named *Guest Mode* and/or *Vacation Mode*. |

Devices without an area don't appear in rooms, so give them one under **Settings → Areas**.

## Settings (all optional)

Anything you set replaces what was found automatically. Put the settings under the card:

```yaml
      - type: custom:modern-comfort
        weather: weather.my_station
        exclude:                      # hide entities, devices or whole areas
          - media_player.bedroom_tv
          - garage
        outside_areas: [roof]         # also show these areas under Gardens
        news:
          name: BBC
          entity: event.bbc_news      # a Feed Reader entity, or any text entity
          picture: https://example.com/bbc-logo.png
          after: "20:00"              # optional: only show it between these times
          before: "05:00"
        # news: false                 # never show news
```

| Setting | What it does |
|---|---|
| `weather` | Weather entity for the top card and gardens. |
| `people` | List of `name` + `entity` (person) to show instead of everyone. |
| `exclude` | Entity IDs, device IDs or area IDs to leave out. |
| `outside_areas` | Area IDs to show under Gardens. |
| `news` | `false` to hide, or `name`, `entity`, `picture`, `link`, `after`, `before`. |
| `speakers` | List of `name` + `entities` (one entry per real speaker; first entity is used for the power button). |
| `speaker_groups` | List of `name` + `entities` + `members` (speaker names hidden while the group plays). |
| `vacuum` | Vacuum shown under Right now while it cleans. |
| `guest_mode`, `modes: {vacation: ...}`, `house` | The House tile and its pop-up. |
| `rooms` | Your own list of rooms. When set, nothing is found automatically. See [examples/full.yaml](examples/full.yaml). |

## Updating

HACS shows updates automatically. After updating, reload the browser; on the phone app use **Settings → Companion app → Troubleshooting → Reset frontend cache**.

## Licence

MIT. Free to use, change and share.
