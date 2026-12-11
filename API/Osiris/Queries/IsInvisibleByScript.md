### Description

Works much like [IsInvisible](IsInvisible.md), but only checks if an `_Object` has been set to invisible forcibly through script. This does not account for spells, scrolls and potions.

### Further Information

`_Bool` will return 1 if the `_Object` is invisible through script and 0 if not.

An object set to become invisible with the `SetVisible` call will return 1.

### Full Definitions

`query IsInvisibleByScript((GUIDSTRING)_Object, [out](INTEGER)_Bool)`

### See Also

- [IsInvisible](IsInvisible.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInvisibleByScript)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInvisibleByScript)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInvisibleByScript)
