
### Full Definitions

`event CharacterCreationFinished()`

### Example(s)

```
IF
CharacterCreationFinished()
AND
DB_QRYRTN_TUT_CharacterCreation_GetUserDummy(_CCDummy)
THEN
NOT DB_QRYRTN_TUT_CharacterCreation_GetUserDummy(_CCDummy);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.SharedDev.Z_Shared_TutorialCharacterCreation)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterCreationFinished)
