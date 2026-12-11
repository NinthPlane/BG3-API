
### Full Definitions

`call DialogAddActor((INTEGER)_InstanceID, (GUIDSTRING)_Actor)`

### Example(s)

```
PROC
PROC_BlockUseOfItem(_Player, S_MOO_RoofAccessDoor_0eca4cd0-6fa5-421f-80e9-446c2b758606)
AND
NOT DB_GlobalFlag(MOO_Audience_State_GrantedPermission_ef5c0ad1-8aae-48b8-a438-5989b1778f9a)
AND
DB_DialogName(MOO_Audience_AccessCultist_49ad9a32-be79-4e30-ad8d-0de5c68a9c0e, _ID)
AND
GetFlag((FLAG)MOO_Audience_HasMet_AccessCultist_46449183-e8a2-7ac3-4c8e-ea386a80dc17, _Player, 0)
THEN
SetFlag((FLAG)MOO_Audience_HasMet_AccessCultist_46449183-e8a2-7ac3-4c8e-ea386a80dc17, _Player, 0);
DialogAddActor(_ID, _Player);
DB_CustomUseItemResponse(_Player, S_MOO_RoofAccessDoor_0eca4cd0-6fa5-421f-80e9-446c2b758606, 0);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_MOO_Audience_BlockedDoor)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogAddActor)
