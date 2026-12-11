### Description

Makes the persistent level template instance `_LevelTemplate` in the current level/region active.

If previously another persistent instance of that level template was active (in this level/region or in another one), by default all interactive objects present in that previous instance (within the **LevelTemplateBoundTrigger** specified in the *Level* -> *Edit Level Data...* of the template level) will be teleported to the newly activated one. This not only holds for objects defined inside the level template, but also for characters that entered the level template instance or items that were dropped there.

### Further Information

Characters that get teleported as a result of this activation and that were in combat, will leave this combat. They may immediately enter it again in case the alignments of nearby characters cause combat to start though. Items will remain in the combats they were involved in, if any. If you wish combats to remain active, use call ActivatePersistentLevelTemplateWithCombat instead.

### Full Definitions

`call ActivatePersistentLevelTemplate((LEVELTEMPLATEGUID)_LevelTemplate)`

### See Also

- [ActivatePersistentLevelTemplateWithCombat](ActivatePersistentLevelTemplateWithCombat.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ActivatePersistentLevelTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ActivatePersistentLevelTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=ActivatePersistentLevelTemplate)
