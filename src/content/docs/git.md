---
title: Git的使用
description: Git的简介和基本指令
category: 'tools'
tags: [Git]
---  
# Git的简介及基本指令 
### 一、Git的简介

#### 1、简介
git是一款分布式版本控制系统，用于追踪文件变化、协作开发、回退历史版本。它由 Linus Torvalds 于 2005 年创建，最初用于管理 Linux 内核开发。
#### 2、核心概念 
 - **仓库（Repository）：** 存放项目文件和完整历史记录的地方。
 - **提交（Commit）：** 记录某事某刻的文件状态以及说明
 - **分支（Branch）：** 独立的开发线，默认主分支通常叫 main 或 master
 - **远程（Remote）：** 托管在服务器上的仓库副本，如 GitHub、GitLab或Gitee，可提供项目地址供他人克隆
 - **暂存区（Staging Area）：** 提交前临时存放改动的区域
#### 3、工作流程
工作区 → git add → 暂存区 → git commit → 本地仓库 → git push → 远程仓库
### 二、Git的基本指令
```bash

# 初始化与克隆
git init                    # 在当前目录初始化仓库
git clone <url>             # 克隆远程仓库，把“<url>”替换成git的项目地址就可以了

# 日常提交
git status                  # 查看状态
git add <file>              # 添加到暂存区 ，把“<file>”替换成你想要暂存的文件
# 例如：git add src/pages/index.vue

git add .                   # 添加所有改动
git commit -m "说明"        # 提交
#例如：git commit -m "修改index页面主题按钮样式"

# 分支
git branch                  # 查看本地分支
git branch -r               # 查看远端分支
git checkout -b <name>      # 创建并切换分支
git checkout <name>         # 切换分支
git merge <branch>          # 合并分支
#例如：git merge dev    将dev分支合并到当前分支

# 远程协作
git remote -v               # 查看远程地址
git push                    # 推送到远程
git pull                    # 拉取并合并远程更新

# 历史查看
git log --oneline           # 简洁提交历史
git diff                    # 查看差异

```
#### 怎么把本地分支连接到远端分支呢？
 分为两种情况         
 - **情况一：本地分支已经有对应远端分支**
  比如远程已经有 origin/main，你本地也有 main，但还没绑定：
```bash 
  git branch --set-upstream-to=origin/main main
  # 或者简写为
  git branch -u origin/main
```
  - **情况二：本地新建的分支，远端还没有**
   比如你本地创建了dev分支，但是远端没有
```bash 
  git push --set-upstream origin dev
  # 或者简写为
  git push -u origin dev
```
**PS:-u是--set-upstream的缩写**
以上就是Git的简介与基本指令，如果在本地开发的过程中觉得指令的方式复杂、不好记，也可以使用ide的可视化工具或者Git小乌龟作为可视化工具