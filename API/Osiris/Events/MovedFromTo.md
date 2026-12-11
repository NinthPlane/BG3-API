
### Full Definitions

`event MovedFromTo((GUIDSTRING)_MovedObject, (GUIDSTRING)_FromObject, (GUIDSTRING)_ToObject, (INTEGER)_IsTrade)`

### Example(s)

```
IF
MovedFromTo((ITEM)S_LOW_UNI_CarrionJar_Heart_13d8bafe-6614-4ae8-be27-2e1e1d294492, S_LOW_Thrumbo_c20c1d4e-eea9-473b-b26e-abe5973ba0eb, _,_)
AND
IsDead((CHARACTER)S_LOW_Thrumbo_c20c1d4e-eea9-473b-b26e-abe5973ba0eb,0)
THEN
Die((CHARACTER)S_LOW_Thrumbo_c20c1d4e-eea9-473b-b26e-abe5973ba0eb, DEATHTYPE.Physical, 0);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3b_LOW_PhilgravesMansion)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MovedFromTo)
