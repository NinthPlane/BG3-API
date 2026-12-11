
### Full Definitions

`call DialogRequestSmoothStop((GUIDSTRING)_Speaker)`

### Example(s)

```
PROC
PROC_SmoothStopDialog((GUIDSTRING)_Object)
AND
NOT DB_ObjectIsDialogSoftLocked(_,_Object)
THEN
DialogRequestSmoothStop(_Object);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared._CRIME_CrimeTriggers)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogRequestSmoothStop)
