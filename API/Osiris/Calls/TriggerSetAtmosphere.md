### Description

Changes the atmosphere in atmosphere trigger `_Trigger` to the atmosphere resource with UUID `_AtmosphereUUID`.

### Further Information

- As mentioned above, the UUID must be the UUID of a resource, *not* of a root template. Additionally, the `_Trigger` must be an atmosphere trigger and not any other kind of trigger.
- The atmosphere you specify must have been added as one of the possible atmospheres that can be used in that atmosphere trigger via the "Atmospheres" property of the sidebar. Afterwards, you must also render all light probes again.
- If the atmosphere changes abruptly, make the fading time of the atmosphere trigger longer. This means that the exposure of the HDR can't keep up. It's kind of like pointing a video camera from a dark room out into a sunlit street - it'll take a bit of time to adjust.

### Full Definitions

`call TriggerSetAtmosphere((TRIGGER)_Trigger, (STRING)_AtmosphereUUID)`

### Example(s)

```
PROC
PROC_AttackOnDen_CombatSetup()
THEN
TriggerSetAtmosphere((TRIGGER)_RangerCamp, "4c6be3e8-345c-8729-2c44-d2f57ce095cf");
```

### See Also

- [TriggerResetAtmosphere](TriggerResetAtmosphere.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerSetAtmosphere)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerSetAtmosphere)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerSetAtmosphere)
