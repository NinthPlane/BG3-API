### Description

Sets `_Bool` to 1 if `_Character` is in the same party as `_Target`, or 0 if they are not.

### Further Information

- Technically the engine supports multiple parties, but BG3 has been designed to only have 1 party exist at the same time. Because of this, the query expects a `_Character` and a `_Target`.

### Full Definitions

`query IsInPartyWith((CHARACTER)_Character, (CHARACTER)_Target, [out](INTEGER)_Bool)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsInPartyWith)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=IsInPartyWith)
- [Source](https://docs.baldursgate3.game/index.php?title=IsInPartyWith)
