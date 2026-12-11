# Usage : python scripts/installer_skill.py <prompt.md> <projet>/.claude/skills/<nom>/SKILL.md — extrait le skill embarqué dans un prompt et l'installe (refuse d'écraser un SKILL.md existant).
import pathlib, re, sys
src, dest = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
t = src.read_text(encoding='utf-8')
nom = re.search(r'^\s+name: (.+)$', t, re.M).group(1)
desc = re.search(r'^\s+description: (.+)$', t, re.M).group(1)
corps = t.split('\n===== DÉBUT DU SKILL =====\n', 1)[1].split('\n===== FIN DU SKILL =====', 1)[0]
assert not dest.exists(), 'existe déjà'
dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_text(f'---\nname: {nom}\ndescription: {desc}\n---\n{corps}\n', encoding='utf-8', newline='\n')
