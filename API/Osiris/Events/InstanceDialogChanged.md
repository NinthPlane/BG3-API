
### Full Definitions

`event InstanceDialogChanged((INTEGER)_InstanceID, (DIALOGRESOURCE)_OldDialog, (DIALOGRESOURCE)_NewDialog, (INTEGER)_OldDialogStopping)`

### Example(s)

```
IF
InstanceDialogChanged(_, CAMP_MonitorIntro_CFM_6aa2bfc3-d9e6-a2d8-d017-25d59d9f757a, FOR_Monitor_Dinner_c6618ea4-f1a5-086f-936e-402f4d74fa38, _)
THEN
PROC_State_Progress((CHARACTER)S_GLO_Monitor_f65becd6-5cd7-4c88-b85e-6dd06b60f7b8, "GLO_Monitor", "GLO_Monitor_MonitorVisit");
PROC_GLO_Monitor_Poof();
DB_GLO_MonitorIntro_HadIntro(1);
SetFlag((FLAG)NIGHT_MonitorIntro_a9297517-ab4d-482d-b287-fc6e7001d93e);
PROC_GLO_MonitorAppearUnregisterAll();
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act1_FOR_Monitor_PostEA)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+InstanceDialogChanged)
