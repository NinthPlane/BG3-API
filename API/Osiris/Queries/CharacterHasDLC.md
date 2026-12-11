
### Full Definitions

`query CharacterHasDLC((CHARACTER)_Character, (DLC)_DLC, [out](INTEGER)_HasDLC)`

### Example(s)

```
QRY
QRY_CharacterHasSongDLC((CHARACTER)_Character)
AND
CharacterHasDLC(_Character, (DLC)DLC_Gustav_DigitalDeluxe_43962845-7d10-4bf0-ac1f-f13984e430b3,1)
THEN
DB_NOOP(1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_DLC_Gustav)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterHasDLC)
