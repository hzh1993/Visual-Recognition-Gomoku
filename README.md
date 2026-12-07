# 五子棋的视觉识别项目
基于 https://github.com/whyb/Gomoku-AI/

在此基础上实现五子棋的视觉识别, 支持拍照、截图粘贴、图片上传 后应用到棋盘, 使用Service Worker支持离线访问


本地部署需要https 和 localhost 下运行

## Web Demo

[演示网址](https://hzh1993.github.com/Visual-Recognition-Gomoku/webdemo/)

[![Demo](webdemo/demo.png)](https://hzh1993.github.com/Visual-Recognition-Gomoku/webdemo/)

点击显示/隐藏按钮, 可以切换显示

segment.onnx 使用 yolo26n-seg.pt 微调后导出 训练集500张图片, 验证集300张图片 用来检测外边框和内边框, class: 0 外边框, class:1 内边框

detect.onnx 使用 yolo26n.pt 微调后导出 训练集500张图片, 验证集300张图片 用来检测黑白棋子位置, class: 0 黑色棋子, class:1 白色棋子
