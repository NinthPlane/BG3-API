
### Full Definitions

`event ForceMoveStarted((GUIDSTRING)_Source, (GUIDSTRING)_Target, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
ForceMoveStarted(_Player, S_SCL_DeadGithExplorer_001_228e2f85-358d-4747-8dc0-df7f198f1c68, _)
AND
QRY_OnlyOnce("SCL_OliversDiary_AxeGravityReset")
THEN
SetGravity(S_SCL_OliversDiary_DadsAxe_b7d2149f-dcd4-4244-858c-aaae7af6e9b3, GRAVITYTYPE.Enabled);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_SCL_Oliver)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ForceMoveStarted)
