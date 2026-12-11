
### Full Definitions

`call StartVoiceBark((VOICEBARKRESOURCE)_Bark, (CHARACTER)_Source)`

### Example(s)

```
IF
UseFinished(_Player, S_LOW_ToobinFormulas_22ed4668-af60-48c9-bbf9-61d6c23ea5a0, _)
AND
QRY_OnlyOnce("LOW_SteelWatchFoundry_ReadToobinBook")
THEN
StartVoiceBark((VOICEBARKRESOURCE)LOW_SteelWatchFoundry_VB_ReadZannerBook_0b48f350-494a-91b6-a752-c4f8b9b7648a, _Player);
DB_LOW_SteelWatchFoundry_ReadZannersBook(1);
SetFlag(LOW_SteelWatchFoundry_State_ReadToobinBook_a116650f-3212-4781-a9f3-10b3e0f66c45);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_SteelWatchFoundry_ControlCentreLevel)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartVoiceBark)
