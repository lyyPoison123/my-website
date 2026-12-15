列表推导式是一种更加简洁，高效生成列表的方式，本质即用一条代码替代多行循环语句
### 1,基本语法格式：
	[expression(可以对后面的item进行操作) for  item(任意元素) in iterable（迭代器）]
	相当于：
		result = []
		for item in iterable:
		    result.append(expression)
		示例：
		squares = [x**2 for x in range(7)]
		(此时squares为列表0,1,4,9,16,25,36)

### 2,进阶语法格式
	1,带条件的列表推导式：
		[expression for item in iterable if condition]
		相当于：
			result = []
				for item in iterable:
					if condition:
					    result.append(expression)
		# 示例：获取0-9中偶数的平方
		even_squares = [x**2 for x in range(10) if x % 2 == 0]
		print(even_squares)  # 输出: [0, 4, 16, 36, 64]
	2，带else的条件表达式：
		（必须放在for前面）
		[expression_if if condition else expression_else for item in iterable]
		相当于：
			result = []
				for item in iterable:
					if condition:
					    ressult.append(expression_if)
					else:
						ressult.append(expression_else)
		# 示例：将列表中的偶数加倍，奇数保持不变
		numbers = [1, 2, 3, 4, 5]
		result = [x*2 if x % 2 == 0 else x for x in numbers]
		print(result)  # 输出: [1, 4, 3, 8, 5]
	3，嵌套循环的列表推导式：
	[expression for item1 in iterable1 for item2 in iterable2]
	多用来将两个不同的列表以更加简洁的方式结合在一起
		相当于：
		result = []
		for item1 in iterable1:
			for item2 in iterable2:
				result.append(f'{item1}{item2}')
