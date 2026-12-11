### Description

This query is what registers a new disturbance for a given character. Disturbances are specific events and circumstances in the game that can be user-defined using the **stats editor**. NPCs will react to disturbances using what we call **generic behaviours**.

- `_Player` is the source of the disturbance, aka instigator or criminal. It cannot be **NULL**. Unless the position is explicitly specified through [CharacterRegisterCrimeWithPosition](CharacterRegisterCrimeWithPosition.md) , this is the location of the disturbance.
- `_CrimeType` the type of disturbance as defined in the **stats editor**.
- `_Evidence` can reference a character, item, trigger, that is important to this disturbance. E.g. for a **Steal** crime it's the stolen item, and when trespassing it's the trespass trigger. It can be **NULL**.
- `_Victim` can reference the character that should be preferred for reacting to this disturbance under certain conditions. It is also important for victim-only disturbances, in which case either the victim reacts or no-one does.
- `_CrimeID` is an integer by which the crime is tracked internally.

### Further Information

The query will fail if the character is not available(ie. not in the level) or if the disturbance does not exist. The query will also fail if [ShutdownCrimeSystem](../Calls/ShutdownCrimeSystem.md) was called, but this isn’t something that would occur during a typical play session.

### Full Definitions

`query CharacterRegisterCrime((CHARACTER)_Player, (STRING)_CrimeType, (GUIDSTRING)_Evidence, (CHARACTER)_Victim, (INTEGER)_CrimeID, [out](INTEGER)_Success)`

### See Also

- [CharacterRegisterCrimeWithPosition](CharacterRegisterCrimeWithPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterRegisterCrime)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterRegisterCrime)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterRegisterCrime)
