# QRScout

Scout an FRC match on a phone or tablet and scan the result into a spreadsheet. Each team chooses its fields, their order and the separator between values.

**[Open QRScout](https://frc2713.github.io/QRScout/)** · [Configuration guide](docs/configuration.md) · [Example for 2026](config/2026/config.json)

## Try a practice match

1. Open the app on a scouting device while online. Under **Edit Config**, use **Download Config** before replacing an existing setup.
2. Try the default form or use **Upload Config** with your team's JSON file. Use **Copy Column Names** to prepare a blank sheet.
3. Enter a practice match, fill the required fields and tap **Commit**. Scan the QR code into the first cell of an empty row. With the default tab separator, check that each value lands under the expected heading.
4. Confirm the row arrived before you reset the form. Check which pre-match values carried over.
5. Before an event, reload offline and repeat the scan on every device. Save a separate copy of the configuration. It does not contain match results.

## Help improve QRScout

[Report a bug or volunteer](https://github.com/FRC2713/QRScout/issues/new/choose) · [Contribute](CONTRIBUTING.md) · [Roadmap](ROADMAP.md)

We welcome tablet testing, examples, documentation and code. To share a configuration, remove personal information and include an example output row. For sensitive reports use the [security policy](SECURITY.md).

## Stewardship

Red Hawk Robotics (FRC 2713) has maintained QRScout and is inviting other teams to help lead it. See [governance](GOVERNANCE.md), [maintainer roles](MAINTAINERS.md) and [community expectations](CODE_OF_CONDUCT.md).

Released under the [MIT license](LICENSE). Thanks to The Open Alliance, Red Hawk Robotics and everyone who has contributed.
