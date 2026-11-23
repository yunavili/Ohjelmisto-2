"use strict";

function voting() {
    const candidates = [];
    const numCandidates = parseInt(prompt("Enter the number of candidates"), 10);
    
    for (let i = 1; i <= numCandidates; i++) {
        const name = prompt(`Name for candidate ${i}`).toLowerCase();
        candidates.push({
            name: name,
            votes: 0,
        });
    }
    
    const numVoters = parseInt(prompt("Enter the number of voters"), 10);
    for (let i = 1; i <= numVoters; i++) {
        const vote = prompt(`Voter ${i}, enter candidate name or leave empty for no vote`).toLowerCase();
        if (vote) {
            let found = false;
            for (let candidate of candidates) {
                if (candidate.name === vote) {
                    candidate.votes++;
                    found = true;
                    break;
                }
            }
            }
        }

        candidates.sort((a, b) => b.votes - a.votes)
        const winner = candidates[0];
    }
