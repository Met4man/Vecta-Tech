# Not served, not tracked

`team-tablet.WATERMARKED.jpg` is a rawpixel **preview** file  -  it has the
rawpixel watermark burned into the lower left. It is parked here, outside
`public/`, so it is never served from the site, and it is listed in
`.gitignore`, so it is not committed either: a clone of this repository would
otherwise redistribute a watermarked preview to everyone who pulled it.

It stays on disk as a reference for which photo was chosen.

To use it: download the licensed copy from rawpixel, save it as
`public/images/team-tablet.jpg`, and restore the third frame in the home
page photo band (`app/page.tsx`, the `.photo-band` block).

Do not crop the watermark off. That evades the licence rather than meeting it.
