### Description

Resets the atmosphere trigger to its default atmosphere, listed as first one in its Atmospheres sidebar property.

### Further Information

For call to take an effect, the default atmosphere of atmosphere trigger can be overridden with [TriggerSetAtmosphere](TriggerSetAtmosphere.md).

### Full Definitions

`call TriggerResetAtmosphere((TRIGGER)_Trigger)`

### Example(s)

```
PROC
PROC_AttackOnDen_VictoryInvitation()
THEN
TriggerResetAtmosphere((TRIGGER)_RangerCamp);
```

### See Also

- [TriggerSetAtmosphere](TriggerSetAtmosphere.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerResetAtmosphere)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerResetAtmosphere)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerResetAtmosphere)
