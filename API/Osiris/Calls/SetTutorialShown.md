### Description

Sets a particular tutorial as shown to the user who owns this character.

### Further Information

Shown tutorials do not popup if they are called to show again.

Tutorials being shown is saved in user’s profile data.

### Full Definitions

`call SetTutorialShown((CHARACTER)_Character, (UNIFIEDTUTORIAL)_TutorialGuid)`

### Example(s)

```
IF
TutorialEvent(_Player, (TUTORIALEVENT)_AttackHit_Resistance)
AND
QRY_GLO_Tutorials_IsAfterHelmFightStart()
THEN
PROC_ShowUnifiedTutorialForPlayer(_Player, (UNIFIEDTUTORIAL)_Examine__Resistances);
SetTutorialShown(_Player, (UNIFIEDTUTORIAL)_Examine__Immune);
SetTutorialShown(_Player, (UNIFIEDTUTORIAL)_Examine__Vulnerabilities);
```

### See Also

- [HideTutorial](HideTutorial.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetTutorialShown)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetTutorialShown)
- [Source](https://docs.baldursgate3.game/index.php?title=SetTutorialShown)
