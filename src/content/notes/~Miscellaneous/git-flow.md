---
title: 'Git-Flow'
---

```mermaid
%%{init: {'gitGraph': {'mainBranchName': 'master'}, 'themeVariables': {
	'git2': '#aaa',
	'git4': '#aaa',
	'git5': '#888',
	'git7': '#888'
}}}%%
gitGraph
	checkout master
	commit
	branch dev
	branch "feature/featureA"
	commit
	commit
	checkout dev
	merge "feature/featureA"
	checkout "feature/featureA"
	commit
	checkout dev
	merge "feature/featureA"
	branch "release/1.0.0"
	checkout "release/1.0.0"
	commit id: "Update version from 1.0.0-SNAPSHOT to 1.0.0"
	checkout master
	merge "release/1.0.0" tag: "v1.0.0"
	branch "prepare/1.0.0"
	checkout "prepare/1.0.0"
	commit id: "Update version from 1.0.0 to 1.0.1-SNAPSHOT"
	checkout dev
	merge "prepare/1.0.0"
	branch "feature/featureB"
	commit
	commit
	checkout dev
	merge "feature/featureB"
	branch "release/1.0.1"
	checkout "release/1.0.1"
	commit id: "Update version from 1.0.1-SNAPSHOT to 1.0.1"
	checkout master
	merge "release/1.0.1" tag: "v1.0.1"
	branch "prepare/1.0.1"
	checkout "prepare/1.0.1"
	commit id: "Update version from 1.0.1 to 1.0.2-SNAPSHOT"
	checkout "dev"
	merge "prepare/1.0.1"
```
