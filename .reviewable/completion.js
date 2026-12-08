// dependencies: lodash4
// Dev test: designate kerpleplop on src/carrot.ts; everything else is open to anyone.
// Missing output properties fall back to the default condition.
for (const file of review.files) {
  file.designatedReviewers = file.path === 'src/carrot.ts' ?
    [{username: 'kerpleplop'}] : [{builtin: 'anyone'}];
}
return {files: review.files};
