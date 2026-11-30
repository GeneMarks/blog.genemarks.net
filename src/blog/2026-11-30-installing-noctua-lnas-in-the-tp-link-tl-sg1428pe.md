---
title: Installing Noctua LNAs in the TP-Link TL-SG1428PE
tags: ["tutorial", "networking", "modding"]
created: "2026-11-30 10:21:00 America/New_York"
---

Some have reported their switches bricking from overheating after replacing the OEM fans with weaker Noctua ones. Even though I don't really have *that* big of a load, those anecdotes still spooked me enough to cross it off on my quest to make this jet-engine switch a little quieter.

Instead, I decided to go for the safer bet and install Noctua Low-Noise Adapters. It was pretty straightforward, albiet with a couple minor hiccups.

### Materials
- [Noctua NA-SRC7 or NA-SRC10](https://www.noctua.at/en/products/na-src7)
- Phillips Head Screwdriver *(You may need one smaller and one larger.)*
- Utility Knife

That's all you should need. Luckily it's not that complex a mod.

#### Note About Hardware Revisions
When performing this mod, you may notice slight differences in your hardware depending on the version you have. Confusingly, my switch's web UI displays the hardware version as `3.0`. Though, as you can see on the board itself, it seems to be the updated version `3.6`.

![TL-SG1428PE motherboard version](/uploads/network-switch/board.webp)

### Opening the Switch Up
There are `6` small screws you have to unscrew at the following locations on three of the switch's sides.

You'll notice I circled an empty spot on two sides. Those screws are actually located directly under the rack mount brackets, I just hadn't taken them off yet.

![TL-SG1428PE screw locations](/uploads/network-switch/screws.webp)

After taking all screws out, the top housing simply hinges up and off. Keep in mind there is another hardware version that has tabs that need to be pressed in order for the front plate to pop out.[^1] With my specific version, it wasn't necessary to mess with the front plate at all.

### Unplugging the Fan Connectors
When you go to pull out the fan connectors from the pins, there will likely be some dried clay adhesive. Mine had some running vertically, merging the connectors, pins, and board all together. I took a utility knife with a new blade and carefully cut through the clay at the line where the connector meets the pin housing.

With that sliced, I was able to use the knife to pry up on the material while gently pulling and wiggling the connector back and forth with my other hand. I then repeated the same for the second fan connector. You really want to be careful during this part, as it may not take as much force as you might expect to rip the pins off the board.

![TL-SG1428PE fan pins with clay adhesive](/uploads/network-switch/fan-pins.webp)

Again, in another version of this switch, it seems TP-Link spread the adhesive on the other side, sometimes leaking onto the nearby capacitors. You'll definitely want to cut through the material so as to uncouple the capacitors and fan connectors in this case.

### Installing the Low-Noise Adapters
The Noctua Low-Noise Adapters are handy little wires that lower the voltage fed to the fans.
> Connected between the fan and the power source, the adapters reduce the running speed and noise emission of the fans.
> <cite>[Noctua](https://www.noctua.at/en/products/na-src7)</cite>

![noctua low-noise adapter](/uploads/network-switch/lna.webp)

The adapters come in a pack of three. The 3-pin version ([NA-SRC10](https://www.noctua.at/en/products/na-src10)) I bought awhile ago seems to be discontinued at this point, though the 4-pin version ([NA-SRC7](https://www.noctua.at/en/products/na-src7)) should work just fine too.

It really is as simple as just plugging them into each fan connector, and then into the pins on the board. I removed the labels wrapped around the cables to help them bend easier.

![noctua low-noise adapters plugged into the TL-SG1428PE](/uploads/network-switch/installing-lnas.webp)

After plugging them in, I used a single cable tie to keep the two wires tidy. The whole setup sits tidy in the corner of the case without any further modifications.

![noctua low-noise adapters cable tied in corner of TL-SG1428PE case](/uploads/network-switch/done.webp)

### Finished Mod
Screw the case back together and you're done. Don't panic when you first turn the switch back on. While it boots, the full-speed fans might sound identical to before the mod. When the switch is fully booted, you should hopefully notice things running a bit quieter than before. I haven't taken any measurements, but the difference is quite noticeable, and a solid start in the quest to silence this powerful but LOUD switch.

![network rack](/uploads/network-switch/network-rack.webp)

[^1]: See Calvin Bui's tear down [here](https://calvin.me/tp-link-t1600g-28ps-fan-swap/).
