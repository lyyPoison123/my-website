## 1，读取文件：
```python
def __init__(self, image_path):

        # 读取图像（BGR格式），并转换为RGB/灰度图

        img_bgr = cv2.imread(image_path)//核心操作

        if img_bgr is None:

            raise ValueError("图片加载失败，请检查路径")

        self.img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)

        self.img_gray = None  # 留待后续转换
```
- ## 重要函数：
- 1，imread（）读取路径
- 2，cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)转换为BRG

## 2，转换图片为灰度图：
```python
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
//或者直接读取灰度图
gray = cv2.imread(image_Path,cv2.IMREAD_GRAYSCALE)
```

## 3，单独提取RGB
- （opencv中图片第三维度0，1，2索引分别为B，R，G）
```python
cv2.imshow("blue",image[ : , : , 0])

cv2.imshow("green",image[:,:,1])

cv2.imshow("red",image[:,:,2])
```

## 4，显示图片
```python
cv2.imshow("gray",gray)//第一个参数是窗口名称
```

## 5，让图片能够停留在窗口上
```python
cv2.waitkey()
```

## 6，裁剪图片
- 将图片视为三维数组，前二维是图片的行和列
```python
crop = image[10:100,47:120]
```

## 7,绘制图形
```python
cv2.line(img,(y1,y2),(x1,x2),(255,0,0),2)//图片变量，行范围，列范围，颜色，线条粗细
cv2.rectangle(img,(y1,y2),(x1,x2),(255,0,0),2)
cv2.circle(img,(x,y),20（半径）,(255,0,0),2)
cv2.putText(img,"hello",(x,y),0(字体序号),1(缩放系数),(255,0,0),2(粗细),1(线条类型))
```

## 8，图片降噪（高斯滤波）
```python
gauss = cv2.GaussianBlur(image,(5,5),0)//图片变量，卷积核大小，sigmax（越大越模糊）
```

## 9，拐角识别
```python
corners = cv2.goodFeaturesToTrack(gray,500,0.1,10)//重要函数

for corner in corners:

    x,y = corner.ravel()

    cv2.circle(image,(int(x),int(y)),3,(255,0,255),-1)
```

## 10，模板匹配
```python
template = gray[75:105,235:265]//选择模板



match = cv2.matchTemplate(gray,template,cv2.TM_CCOEFF_NORMED)（基于严格大小的匹配）

location = np.where(match >=0.8)#实际返回元组，包含两个数组，第一个数组是符合的y，第二个是符合的x

w,h = template.shape[0:2]

for p in zip(*location[::-1]):

    x1,y1 = p[0],p[1]

    x2,y2 = x1+w,y1+h

    cv2.rectangle(image,(x1,y1),(x2,y2),(255,0,255),2)
```

## 11，边缘检测
```python
canny = cv2.Canny(gray,100,200)//后两个参数为梯度区间
```
![Canny 边缘检测的双阈值示意图](/journal/canny-thresholds.png)

## 12，阈值算法（将图片分为黑与白）

```python
ret,binary = cv2.threshold(gary,10,255,cv2.THRESH_BINARY)//阈值10，最大灰度255

#自适应阈值算法
binary_adaptive = cv2.adaptiveThreshold(gray,255,cv2.ADAPTIVE_THRESH_GAUSSIAN_C,cv2.THRESH_BINARY,155,1)//115指的是每个分割区域的像素大小
```

## 13，图像的形态学算法（腐蚀和膨胀）
```python
_,binary = cv2.threshold(gray,200,255,cv2.THRESH_BINARY_INV)//反向处理（背景是白色）

kernel = np.ones((5,5),np.uint8)
erosion = cv2.erode(binary,kernel)//对图案边缘腐蚀
dilation = cv2.dilate(binary,kernal)//对图案边缘进行膨胀
//实际都是为了清理图案边缘
```
