
### Full Definitions

`event DialogAttackRequested((CHARACTER)_Target, (CHARACTER)_Player)`

### Example(s)

```
IF
DialogAttackRequested((CHARACTER)S_WYR_Posthouse_Equerry_800e7e52-64f1-4a52-a2a2-5a409e8aab53, _Player)
AND
DB_GlobalFlag((FLAG)WYR_Posthouse_State_DogAtPosthouse_39d92e64-a60d-4857-8829-920c3b0f80a9)
THEN
PROC_GlobalSetFlagAndCache((FLAG)WYR_Posthouse_State_PlayerAttacksEquerry_98a9b541-a924-1a4c-b7d0-b384fd2281f7);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_WYR_Posthouse)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogAttackRequested)
