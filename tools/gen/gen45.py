import re,json,html
S=open('docs/plans/ch5-script.md').read().split('\n')
def block(head):
    i=next(n for n,l in enumerate(S) if l.startswith(head));j=next(n for n in range(i+1,len(S)) if S[n].startswith('```'));k=next(n for n in range(j+1,len(S)) if S[n].startswith('```'))
    return '\n'.join(S[j+1:k])
for k in (4,5):
    open(f'extract/{k}-story.js','w').write(block(f'### V.{k} STORY')+'\n')
    open(f'extract/{k}-patch.html','w').write(block(f'### V.{k} PATCH NOTES')+'\n')
    open(f'extract/{k}-lab.js','w').write(block(f'### V.{k} LAB ARCHIVE')+'\n')
