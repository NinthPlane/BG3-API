
### Full Definitions

`event TadpolePowerAssigned((CHARACTER)_Character, (STRING)_Power)`

### Example(s)

```
IF
TadpolePowerAssigned(_Player,_)
AND
NOT DB_Achievements_Completed("BG3_Quest11",_Player)
THEN
PROC_Achievements_Unlock("BG3_Quest11",_Player);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Achievements_Gustav)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TadpolePowerAssigned)
