# 云企智创API文档


**简介**:云企智创API文档


**HOST**:http://frp.loveu.click:9999


**联系人**:CloudEnterprise Team


**Version**:v1.0.0


**接口路径**:/v3/api-docs


[TOC]






# 用户管理


## 根据ID获取用户信息


**接口地址**:`/api/v1/user/{userId}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|userId||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultUserVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||UserVO|UserVO|
|&emsp;&emsp;userId|用户ID|integer(int64)||
|&emsp;&emsp;username|用户名|string||
|&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;phone|手机号|string||
|&emsp;&emsp;realName|真实姓名|string||
|&emsp;&emsp;gender|性别：0-未知，1-男，2-女|integer(int32)||
|&emsp;&emsp;avatar|头像|string||
|&emsp;&emsp;birthday|生日|string(date-time)||
|&emsp;&emsp;status|状态：0-禁用，1-正常|integer(int32)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"userId": 0,
		"username": "",
		"email": "",
		"phone": "",
		"realName": "",
		"gender": 0,
		"avatar": "",
		"birthday": "",
		"status": 0,
		"createTime": ""
	},
	"timestamp": 0
}
```


## 获取当前用户信息


**接口地址**:`/api/v1/user/info`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultUserVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||UserVO|UserVO|
|&emsp;&emsp;userId|用户ID|integer(int64)||
|&emsp;&emsp;username|用户名|string||
|&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;phone|手机号|string||
|&emsp;&emsp;realName|真实姓名|string||
|&emsp;&emsp;gender|性别：0-未知，1-男，2-女|integer(int32)||
|&emsp;&emsp;avatar|头像|string||
|&emsp;&emsp;birthday|生日|string(date-time)||
|&emsp;&emsp;status|状态：0-禁用，1-正常|integer(int32)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"userId": 0,
		"username": "",
		"email": "",
		"phone": "",
		"realName": "",
		"gender": 0,
		"avatar": "",
		"birthday": "",
		"status": 0,
		"createTime": ""
	},
	"timestamp": 0
}
```


# 企业管理


## 获取企业详情


**接口地址**:`/api/v1/enterprise/{id}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultEnterpriseVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||EnterpriseVO|EnterpriseVO|
|&emsp;&emsp;enterpriseId|企业ID|integer(int64)||
|&emsp;&emsp;enterpriseName|企业名称|string||
|&emsp;&emsp;creditCode|统一社会信用代码|string||
|&emsp;&emsp;legalPerson|法人代表|string||
|&emsp;&emsp;contactPhone|联系电话|string||
|&emsp;&emsp;email|企业邮箱|string||
|&emsp;&emsp;address|企业地址|string||
|&emsp;&emsp;province|省份|string||
|&emsp;&emsp;city|城市|string||
|&emsp;&emsp;district|区县|string||
|&emsp;&emsp;industry|所属行业|string||
|&emsp;&emsp;scale|企业规模|string||
|&emsp;&emsp;logo|企业logo|string||
|&emsp;&emsp;description|企业简介|string||
|&emsp;&emsp;website|企业官网|string||
|&emsp;&emsp;status|状态：0-待审核，1-已认证，2-审核失败，3-已禁用|integer(int32)||
|&emsp;&emsp;auditRemark|审核备注|string||
|&emsp;&emsp;auditTime|审核时间|string(date-time)||
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"enterpriseId": 0,
		"enterpriseName": "",
		"creditCode": "",
		"legalPerson": "",
		"contactPhone": "",
		"email": "",
		"address": "",
		"province": "",
		"city": "",
		"district": "",
		"industry": "",
		"scale": "",
		"logo": "",
		"description": "",
		"website": "",
		"status": 0,
		"auditRemark": "",
		"auditTime": "",
		"createTime": ""
	},
	"timestamp": 0
}
```


## 更新企业信息


**接口地址**:`/api/v1/enterprise/{id}`


**请求方式**:`PUT`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "enterpriseName": "",
  "creditCode": "",
  "legalPerson": "",
  "contactPhone": "",
  "email": "",
  "address": "",
  "province": "",
  "city": "",
  "district": "",
  "industry": "",
  "scale": "",
  "description": "",
  "website": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|enterpriseCreateDTO|企业创建请求|body|true|EnterpriseCreateDTO|EnterpriseCreateDTO|
|&emsp;&emsp;enterpriseName|企业名称||true|string||
|&emsp;&emsp;creditCode|统一社会信用代码||false|string||
|&emsp;&emsp;legalPerson|法人代表||false|string||
|&emsp;&emsp;contactPhone|联系电话||false|string||
|&emsp;&emsp;email|企业邮箱||false|string||
|&emsp;&emsp;address|企业地址||false|string||
|&emsp;&emsp;province|省份||false|string||
|&emsp;&emsp;city|城市||false|string||
|&emsp;&emsp;district|区县||false|string||
|&emsp;&emsp;industry|所属行业||false|string||
|&emsp;&emsp;scale|企业规模||false|string||
|&emsp;&emsp;description|企业简介||false|string||
|&emsp;&emsp;website|企业官网||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 删除企业


**接口地址**:`/api/v1/enterprise/{id}`


**请求方式**:`DELETE`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 创建企业


**接口地址**:`/api/v1/enterprise`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "enterpriseName": "",
  "creditCode": "",
  "legalPerson": "",
  "contactPhone": "",
  "email": "",
  "address": "",
  "province": "",
  "city": "",
  "district": "",
  "industry": "",
  "scale": "",
  "description": "",
  "website": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|enterpriseCreateDTO|企业创建请求|body|true|EnterpriseCreateDTO|EnterpriseCreateDTO|
|&emsp;&emsp;enterpriseName|企业名称||true|string||
|&emsp;&emsp;creditCode|统一社会信用代码||false|string||
|&emsp;&emsp;legalPerson|法人代表||false|string||
|&emsp;&emsp;contactPhone|联系电话||false|string||
|&emsp;&emsp;email|企业邮箱||false|string||
|&emsp;&emsp;address|企业地址||false|string||
|&emsp;&emsp;province|省份||false|string||
|&emsp;&emsp;city|城市||false|string||
|&emsp;&emsp;district|区县||false|string||
|&emsp;&emsp;industry|所属行业||false|string||
|&emsp;&emsp;scale|企业规模||false|string||
|&emsp;&emsp;description|企业简介||false|string||
|&emsp;&emsp;website|企业官网||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||integer(int64)|integer(int64)|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": 0,
	"timestamp": 0
}
```


## 企业审核


**接口地址**:`/api/v1/enterprise/{id}/audit`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "status": 0,
  "auditRemark": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|enterpriseAuditDTO|企业审核请求|body|true|EnterpriseAuditDTO|EnterpriseAuditDTO|
|&emsp;&emsp;status|审核状态：1-已认证，2-审核失败||true|integer(int32)||
|&emsp;&emsp;auditRemark|审核备注||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 获取企业列表


**接口地址**:`/api/v1/enterprise/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|keyword||query|false|string||
|industry||query|false|string||
|status||query|false|integer(int32)||
|page||query|false|integer(int32)||
|size||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultPageResultEnterpriseVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||PageResultEnterpriseVO|PageResultEnterpriseVO|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list|企业信息|array|EnterpriseVO|
|&emsp;&emsp;&emsp;&emsp;enterpriseId|企业ID|integer||
|&emsp;&emsp;&emsp;&emsp;enterpriseName|企业名称|string||
|&emsp;&emsp;&emsp;&emsp;creditCode|统一社会信用代码|string||
|&emsp;&emsp;&emsp;&emsp;legalPerson|法人代表|string||
|&emsp;&emsp;&emsp;&emsp;contactPhone|联系电话|string||
|&emsp;&emsp;&emsp;&emsp;email|企业邮箱|string||
|&emsp;&emsp;&emsp;&emsp;address|企业地址|string||
|&emsp;&emsp;&emsp;&emsp;province|省份|string||
|&emsp;&emsp;&emsp;&emsp;city|城市|string||
|&emsp;&emsp;&emsp;&emsp;district|区县|string||
|&emsp;&emsp;&emsp;&emsp;industry|所属行业|string||
|&emsp;&emsp;&emsp;&emsp;scale|企业规模|string||
|&emsp;&emsp;&emsp;&emsp;logo|企业logo|string||
|&emsp;&emsp;&emsp;&emsp;description|企业简介|string||
|&emsp;&emsp;&emsp;&emsp;website|企业官网|string||
|&emsp;&emsp;&emsp;&emsp;status|状态：0-待审核，1-已认证，2-审核失败，3-已禁用|integer||
|&emsp;&emsp;&emsp;&emsp;auditRemark|审核备注|string||
|&emsp;&emsp;&emsp;&emsp;auditTime|审核时间|string||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string||
|&emsp;&emsp;pageNum||integer(int32)||
|&emsp;&emsp;pageSize||integer(int32)||
|&emsp;&emsp;pages||integer(int32)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"total": 0,
		"list": [
			{
				"enterpriseId": 0,
				"enterpriseName": "",
				"creditCode": "",
				"legalPerson": "",
				"contactPhone": "",
				"email": "",
				"address": "",
				"province": "",
				"city": "",
				"district": "",
				"industry": "",
				"scale": "",
				"logo": "",
				"description": "",
				"website": "",
				"status": 0,
				"auditRemark": "",
				"auditTime": "",
				"createTime": ""
			}
		],
		"pageNum": 0,
		"pageSize": 0,
		"pages": 0
	},
	"timestamp": 0
}
```


# 权限管理


## 获取角色详情


**接口地址**:`/api/v1/permission/role/{id}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultRoleVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||RoleVO|RoleVO|
|&emsp;&emsp;roleId|角色ID|integer(int64)||
|&emsp;&emsp;roleName|角色名称|string||
|&emsp;&emsp;roleCode|角色编码|string||
|&emsp;&emsp;description|角色描述|string||
|&emsp;&emsp;sortOrder|排序|integer(int32)||
|&emsp;&emsp;status|状态：0-禁用，1-正常|integer(int32)||
|&emsp;&emsp;permissionIds|权限ID列表|array|integer(int64)|
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"roleId": 0,
		"roleName": "",
		"roleCode": "",
		"description": "",
		"sortOrder": 0,
		"status": 0,
		"permissionIds": [],
		"createTime": ""
	},
	"timestamp": 0
}
```


## 更新角色


**接口地址**:`/api/v1/permission/role/{id}`


**请求方式**:`PUT`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "roleName": "",
  "roleCode": "",
  "description": "",
  "sortOrder": 0,
  "permissionIds": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|roleDTO|角色创建/更新请求|body|true|RoleDTO|RoleDTO|
|&emsp;&emsp;roleName|角色名称||true|string||
|&emsp;&emsp;roleCode|角色编码||true|string||
|&emsp;&emsp;description|角色描述||false|string||
|&emsp;&emsp;sortOrder|排序||false|integer(int32)||
|&emsp;&emsp;permissionIds|权限ID列表||false|array|integer(int64)|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 删除角色


**接口地址**:`/api/v1/permission/role/{id}`


**请求方式**:`DELETE`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 获取用户的角色列表


**接口地址**:`/api/v1/permission/user/{userId}/roles`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|userId||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultListRoleVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||array|RoleVO|
|&emsp;&emsp;roleId|角色ID|integer(int64)||
|&emsp;&emsp;roleName|角色名称|string||
|&emsp;&emsp;roleCode|角色编码|string||
|&emsp;&emsp;description|角色描述|string||
|&emsp;&emsp;sortOrder|排序|integer(int32)||
|&emsp;&emsp;status|状态：0-禁用，1-正常|integer(int32)||
|&emsp;&emsp;permissionIds|权限ID列表|array|integer(int64)|
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": [
		{
			"roleId": 0,
			"roleName": "",
			"roleCode": "",
			"description": "",
			"sortOrder": 0,
			"status": 0,
			"permissionIds": [],
			"createTime": ""
		}
	],
	"timestamp": 0
}
```


## 为用户分配角色


**接口地址**:`/api/v1/permission/user/{userId}/roles`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "roleIds": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|userId||path|true|integer(int64)||
|userRoleDTO|用户角色分配请求|body|true|UserRoleDTO|UserRoleDTO|
|&emsp;&emsp;roleIds|角色ID列表||true|array|integer(int64)|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 创建角色


**接口地址**:`/api/v1/permission/role`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "roleName": "",
  "roleCode": "",
  "description": "",
  "sortOrder": 0,
  "permissionIds": []
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|roleDTO|角色创建/更新请求|body|true|RoleDTO|RoleDTO|
|&emsp;&emsp;roleName|角色名称||true|string||
|&emsp;&emsp;roleCode|角色编码||true|string||
|&emsp;&emsp;description|角色描述||false|string||
|&emsp;&emsp;sortOrder|排序||false|integer(int32)||
|&emsp;&emsp;permissionIds|权限ID列表||false|array|integer(int64)|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||integer(int64)|integer(int64)|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": 0,
	"timestamp": 0
}
```


## 获取权限树


**接口地址**:`/api/v1/permission/tree`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultListPermissionTreeVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||array|PermissionTreeVO|
|&emsp;&emsp;permissionId|权限ID|integer(int64)||
|&emsp;&emsp;parentId|父权限ID|integer(int64)||
|&emsp;&emsp;permissionName|权限名称|string||
|&emsp;&emsp;permissionCode|权限编码|string||
|&emsp;&emsp;permissionType|权限类型：1-菜单，2-按钮，3-接口|integer(int32)||
|&emsp;&emsp;path|路由路径|string||
|&emsp;&emsp;icon|图标|string||
|&emsp;&emsp;sortOrder|排序|integer(int32)||
|&emsp;&emsp;status|状态：0-禁用，1-正常|integer(int32)||
|&emsp;&emsp;children|子权限列表|array|PermissionTreeVO|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": [
		{
			"permissionId": 0,
			"parentId": 0,
			"permissionName": "",
			"permissionCode": "",
			"permissionType": 0,
			"path": "",
			"icon": "",
			"sortOrder": 0,
			"status": 0,
			"children": [
				{
					"permissionId": 0,
					"parentId": 0,
					"permissionName": "",
					"permissionCode": "",
					"permissionType": 0,
					"path": "",
					"icon": "",
					"sortOrder": 0,
					"status": 0,
					"children": [
						{}
					]
				}
			]
		}
	],
	"timestamp": 0
}
```


## 获取角色列表


**接口地址**:`/api/v1/permission/role/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultListRoleVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||array|RoleVO|
|&emsp;&emsp;roleId|角色ID|integer(int64)||
|&emsp;&emsp;roleName|角色名称|string||
|&emsp;&emsp;roleCode|角色编码|string||
|&emsp;&emsp;description|角色描述|string||
|&emsp;&emsp;sortOrder|排序|integer(int32)||
|&emsp;&emsp;status|状态：0-禁用，1-正常|integer(int32)||
|&emsp;&emsp;permissionIds|权限ID列表|array|integer(int64)|
|&emsp;&emsp;createTime|创建时间|string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": [
		{
			"roleId": 0,
			"roleName": "",
			"roleCode": "",
			"description": "",
			"sortOrder": 0,
			"status": 0,
			"permissionIds": [],
			"createTime": ""
		}
	],
	"timestamp": 0
}
```


# 内容管理


## 获取文章详情


**接口地址**:`/api/v1/content/article/{id}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultArticleVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||ArticleVO|ArticleVO|
|&emsp;&emsp;articleId||integer(int64)||
|&emsp;&emsp;title||string||
|&emsp;&emsp;summary||string||
|&emsp;&emsp;content||string||
|&emsp;&emsp;cover||string||
|&emsp;&emsp;categoryId||integer(int64)||
|&emsp;&emsp;categoryName||string||
|&emsp;&emsp;authorId||integer(int64)||
|&emsp;&emsp;authorName||string||
|&emsp;&emsp;authorAvatar||string||
|&emsp;&emsp;tags||string||
|&emsp;&emsp;viewCount||integer(int32)||
|&emsp;&emsp;likeCount||integer(int32)||
|&emsp;&emsp;commentCount||integer(int32)||
|&emsp;&emsp;isTop||integer(int32)||
|&emsp;&emsp;isHot||integer(int32)||
|&emsp;&emsp;status||integer(int32)||
|&emsp;&emsp;publishTime||string(date-time)||
|&emsp;&emsp;createTime||string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"articleId": 0,
		"title": "",
		"summary": "",
		"content": "",
		"cover": "",
		"categoryId": 0,
		"categoryName": "",
		"authorId": 0,
		"authorName": "",
		"authorAvatar": "",
		"tags": "",
		"viewCount": 0,
		"likeCount": 0,
		"commentCount": 0,
		"isTop": 0,
		"isHot": 0,
		"status": 0,
		"publishTime": "",
		"createTime": ""
	},
	"timestamp": 0
}
```


## 更新文章


**接口地址**:`/api/v1/content/article/{id}`


**请求方式**:`PUT`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "title": "",
  "summary": "",
  "content": "",
  "cover": "",
  "categoryId": 0,
  "tags": "",
  "status": 0
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|articleDTO|文章创建/更新请求|body|true|ArticleDTO|ArticleDTO|
|&emsp;&emsp;title|文章标题||true|string||
|&emsp;&emsp;summary|文章摘要||false|string||
|&emsp;&emsp;content|文章内容||true|string||
|&emsp;&emsp;cover|封面图URL||false|string||
|&emsp;&emsp;categoryId|分类ID||false|integer(int64)||
|&emsp;&emsp;tags|标签，逗号分隔||false|string||
|&emsp;&emsp;status|状态：0-草稿，1-已发布||false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 删除文章


**接口地址**:`/api/v1/content/article/{id}`


**请求方式**:`DELETE`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 发布文章


**接口地址**:`/api/v1/content/article`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "title": "",
  "summary": "",
  "content": "",
  "cover": "",
  "categoryId": 0,
  "tags": "",
  "status": 0
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|articleDTO|文章创建/更新请求|body|true|ArticleDTO|ArticleDTO|
|&emsp;&emsp;title|文章标题||true|string||
|&emsp;&emsp;summary|文章摘要||false|string||
|&emsp;&emsp;content|文章内容||true|string||
|&emsp;&emsp;cover|封面图URL||false|string||
|&emsp;&emsp;categoryId|分类ID||false|integer(int64)||
|&emsp;&emsp;tags|标签，逗号分隔||false|string||
|&emsp;&emsp;status|状态：0-草稿，1-已发布||false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||integer(int64)|integer(int64)|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": 0,
	"timestamp": 0
}
```


## 文章点赞


**接口地址**:`/api/v1/content/article/{id}/like`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 发表评论


**接口地址**:`/api/v1/content/article/{id}/comment`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "parentId": 0,
  "content": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|commentDTO|评论请求|body|true|CommentDTO|CommentDTO|
|&emsp;&emsp;parentId|父评论ID，回复评论时使用||false|integer(int64)||
|&emsp;&emsp;content|评论内容||true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||integer(int64)|integer(int64)|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": 0,
	"timestamp": 0
}
```


## 获取分类树


**接口地址**:`/api/v1/content/category/tree`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultListCategoryVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||array|CategoryVO|
|&emsp;&emsp;categoryId||integer(int64)||
|&emsp;&emsp;parentId||integer(int64)||
|&emsp;&emsp;categoryName||string||
|&emsp;&emsp;categoryCode||string||
|&emsp;&emsp;icon||string||
|&emsp;&emsp;sortOrder||integer(int32)||
|&emsp;&emsp;articleCount||integer(int32)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": [
		{
			"categoryId": 0,
			"parentId": 0,
			"categoryName": "",
			"categoryCode": "",
			"icon": "",
			"sortOrder": 0,
			"articleCount": 0
		}
	],
	"timestamp": 0
}
```


## 获取评论列表


**接口地址**:`/api/v1/content/article/{id}/comment/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|page||query|false|integer(int32)||
|size||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultPageResultCommentVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||PageResultCommentVO|PageResultCommentVO|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list|评论信息|array|CommentVO|
|&emsp;&emsp;&emsp;&emsp;commentId||integer||
|&emsp;&emsp;&emsp;&emsp;articleId||integer||
|&emsp;&emsp;&emsp;&emsp;parentId||integer||
|&emsp;&emsp;&emsp;&emsp;userId||integer||
|&emsp;&emsp;&emsp;&emsp;username||string||
|&emsp;&emsp;&emsp;&emsp;userAvatar||string||
|&emsp;&emsp;&emsp;&emsp;content||string||
|&emsp;&emsp;&emsp;&emsp;likeCount||integer||
|&emsp;&emsp;&emsp;&emsp;replyCount||integer||
|&emsp;&emsp;&emsp;&emsp;status||integer||
|&emsp;&emsp;&emsp;&emsp;createTime||string||
|&emsp;&emsp;&emsp;&emsp;replies|回复列表|array|CommentVO|
|&emsp;&emsp;pageNum||integer(int32)||
|&emsp;&emsp;pageSize||integer(int32)||
|&emsp;&emsp;pages||integer(int32)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"total": 0,
		"list": [
			{
				"commentId": 0,
				"articleId": 0,
				"parentId": 0,
				"userId": 0,
				"username": "",
				"userAvatar": "",
				"content": "",
				"likeCount": 0,
				"replyCount": 0,
				"status": 0,
				"createTime": "",
				"replies": [
					{
						"commentId": 0,
						"articleId": 0,
						"parentId": 0,
						"userId": 0,
						"username": "",
						"userAvatar": "",
						"content": "",
						"likeCount": 0,
						"replyCount": 0,
						"status": 0,
						"createTime": "",
						"replies": [
							{}
						]
					}
				]
			}
		],
		"pageNum": 0,
		"pageSize": 0,
		"pages": 0
	},
	"timestamp": 0
}
```


## 获取文章列表


**接口地址**:`/api/v1/content/article/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|keyword||query|false|string||
|categoryId||query|false|integer(int64)||
|status||query|false|integer(int32)||
|page||query|false|integer(int32)||
|size||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultPageResultArticleVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||PageResultArticleVO|PageResultArticleVO|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list|文章信息|array|ArticleVO|
|&emsp;&emsp;&emsp;&emsp;articleId||integer||
|&emsp;&emsp;&emsp;&emsp;title||string||
|&emsp;&emsp;&emsp;&emsp;summary||string||
|&emsp;&emsp;&emsp;&emsp;content||string||
|&emsp;&emsp;&emsp;&emsp;cover||string||
|&emsp;&emsp;&emsp;&emsp;categoryId||integer||
|&emsp;&emsp;&emsp;&emsp;categoryName||string||
|&emsp;&emsp;&emsp;&emsp;authorId||integer||
|&emsp;&emsp;&emsp;&emsp;authorName||string||
|&emsp;&emsp;&emsp;&emsp;authorAvatar||string||
|&emsp;&emsp;&emsp;&emsp;tags||string||
|&emsp;&emsp;&emsp;&emsp;viewCount||integer||
|&emsp;&emsp;&emsp;&emsp;likeCount||integer||
|&emsp;&emsp;&emsp;&emsp;commentCount||integer||
|&emsp;&emsp;&emsp;&emsp;isTop||integer||
|&emsp;&emsp;&emsp;&emsp;isHot||integer||
|&emsp;&emsp;&emsp;&emsp;status||integer||
|&emsp;&emsp;&emsp;&emsp;publishTime||string||
|&emsp;&emsp;&emsp;&emsp;createTime||string||
|&emsp;&emsp;pageNum||integer(int32)||
|&emsp;&emsp;pageSize||integer(int32)||
|&emsp;&emsp;pages||integer(int32)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"total": 0,
		"list": [
			{
				"articleId": 0,
				"title": "",
				"summary": "",
				"content": "",
				"cover": "",
				"categoryId": 0,
				"categoryName": "",
				"authorId": 0,
				"authorName": "",
				"authorAvatar": "",
				"tags": "",
				"viewCount": 0,
				"likeCount": 0,
				"commentCount": 0,
				"isTop": 0,
				"isHot": 0,
				"status": 0,
				"publishTime": "",
				"createTime": ""
			}
		],
		"pageNum": 0,
		"pageSize": 0,
		"pages": 0
	},
	"timestamp": 0
}
```


## 删除评论


**接口地址**:`/api/v1/content/comment/{id}`


**请求方式**:`DELETE`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


# 认证管理


## 用户注册


**接口地址**:`/api/v1/auth/register`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "username": "",
  "password": "",
  "email": "",
  "phone": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|registerDTO|用户注册请求|body|true|RegisterDTO|RegisterDTO|
|&emsp;&emsp;username|用户名||true|string||
|&emsp;&emsp;password|密码||true|string||
|&emsp;&emsp;email|邮箱||true|string||
|&emsp;&emsp;phone|手机号||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||integer(int64)|integer(int64)|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": 0,
	"timestamp": 0
}
```


## 用户登出


**接口地址**:`/api/v1/auth/logout`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 用户登录


**接口地址**:`/api/v1/auth/login`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "username": "",
  "password": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|loginDTO|登录请求|body|true|LoginDTO|LoginDTO|
|&emsp;&emsp;username|用户名||true|string||
|&emsp;&emsp;password|密码||true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultLoginVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||LoginVO|LoginVO|
|&emsp;&emsp;token|访问Token|string||
|&emsp;&emsp;refreshToken|刷新Token|string||
|&emsp;&emsp;expiresIn|Token有效期（秒）|integer(int64)||
|&emsp;&emsp;userInfo|用户信息|UserVO|UserVO|
|&emsp;&emsp;&emsp;&emsp;userId|用户ID|integer||
|&emsp;&emsp;&emsp;&emsp;username|用户名|string||
|&emsp;&emsp;&emsp;&emsp;email|邮箱|string||
|&emsp;&emsp;&emsp;&emsp;phone|手机号|string||
|&emsp;&emsp;&emsp;&emsp;realName|真实姓名|string||
|&emsp;&emsp;&emsp;&emsp;gender|性别：0-未知，1-男，2-女|integer||
|&emsp;&emsp;&emsp;&emsp;avatar|头像|string||
|&emsp;&emsp;&emsp;&emsp;birthday|生日|string||
|&emsp;&emsp;&emsp;&emsp;status|状态：0-禁用，1-正常|integer||
|&emsp;&emsp;&emsp;&emsp;createTime|创建时间|string||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"token": "",
		"refreshToken": "",
		"expiresIn": 0,
		"userInfo": {
			"userId": 0,
			"username": "",
			"email": "",
			"phone": "",
			"realName": "",
			"gender": 0,
			"avatar": "",
			"birthday": "",
			"status": 0,
			"createTime": ""
		}
	},
	"timestamp": 0
}
```


# 系统管理


## 获取指定配置


**接口地址**:`/api/v1/system/config/{key}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|key||path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultSystemConfigVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||SystemConfigVO|SystemConfigVO|
|&emsp;&emsp;configId||integer(int64)||
|&emsp;&emsp;configKey||string||
|&emsp;&emsp;configValue||string||
|&emsp;&emsp;configType||string||
|&emsp;&emsp;description||string||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"configId": 0,
		"configKey": "",
		"configValue": "",
		"configType": "",
		"description": ""
	},
	"timestamp": 0
}
```


## 更新系统配置


**接口地址**:`/api/v1/system/config/{key}`


**请求方式**:`PUT`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|key||path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 系统统计


**接口地址**:`/api/v1/system/statistics`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultMapStringObject|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 获取数据字典


**接口地址**:`/api/v1/system/dict/{type}`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|type||path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultListDictVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||array|DictVO|
|&emsp;&emsp;dictId||integer(int64)||
|&emsp;&emsp;dictType||string||
|&emsp;&emsp;label||string||
|&emsp;&emsp;value||string||
|&emsp;&emsp;sortOrder||integer(int32)||
|&emsp;&emsp;remark||string||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": [
		{
			"dictId": 0,
			"dictType": "",
			"label": "",
			"value": "",
			"sortOrder": 0,
			"remark": ""
		}
	],
	"timestamp": 0
}
```


## 获取所有系统配置


**接口地址**:`/api/v1/system/config`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultMapStringString|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


# 文件管理


## 文件上传


**接口地址**:`/api/v1/file/upload`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|file||query|true|file||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultFileVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||FileVO|FileVO|
|&emsp;&emsp;fileId||string||
|&emsp;&emsp;fileName||string||
|&emsp;&emsp;originalName||string||
|&emsp;&emsp;fileUrl||string||
|&emsp;&emsp;fileSize||integer(int64)||
|&emsp;&emsp;fileType||string||
|&emsp;&emsp;mimeType||string||
|&emsp;&emsp;extension||string||
|&emsp;&emsp;createTime||string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"fileId": "",
		"fileName": "",
		"originalName": "",
		"fileUrl": "",
		"fileSize": 0,
		"fileType": "",
		"mimeType": "",
		"extension": "",
		"createTime": ""
	},
	"timestamp": 0
}
```


## 批量上传


**接口地址**:`/api/v1/file/upload/batch`


**请求方式**:`POST`


**请求数据类型**:`multipart/form-data`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|files||query|true|array|file|


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultListFileVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||array|FileVO|
|&emsp;&emsp;fileId||string||
|&emsp;&emsp;fileName||string||
|&emsp;&emsp;originalName||string||
|&emsp;&emsp;fileUrl||string||
|&emsp;&emsp;fileSize||integer(int64)||
|&emsp;&emsp;fileType||string||
|&emsp;&emsp;mimeType||string||
|&emsp;&emsp;extension||string||
|&emsp;&emsp;createTime||string(date-time)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": [
		{
			"fileId": "",
			"fileName": "",
			"originalName": "",
			"fileUrl": "",
			"fileSize": 0,
			"fileType": "",
			"mimeType": "",
			"extension": "",
			"createTime": ""
		}
	],
	"timestamp": 0
}
```


## 文件列表


**接口地址**:`/api/v1/file/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|fileType||query|false|string||
|page||query|false|integer(int32)||
|size||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultPageResultFileVO|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||PageResultFileVO|PageResultFileVO|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list|文件信息|array|FileVO|
|&emsp;&emsp;&emsp;&emsp;fileId||string||
|&emsp;&emsp;&emsp;&emsp;fileName||string||
|&emsp;&emsp;&emsp;&emsp;originalName||string||
|&emsp;&emsp;&emsp;&emsp;fileUrl||string||
|&emsp;&emsp;&emsp;&emsp;fileSize||integer||
|&emsp;&emsp;&emsp;&emsp;fileType||string||
|&emsp;&emsp;&emsp;&emsp;mimeType||string||
|&emsp;&emsp;&emsp;&emsp;extension||string||
|&emsp;&emsp;&emsp;&emsp;createTime||string||
|&emsp;&emsp;pageNum||integer(int32)||
|&emsp;&emsp;pageSize||integer(int32)||
|&emsp;&emsp;pages||integer(int32)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"total": 0,
		"list": [
			{
				"fileId": "",
				"fileName": "",
				"originalName": "",
				"fileUrl": "",
				"fileSize": 0,
				"fileType": "",
				"mimeType": "",
				"extension": "",
				"createTime": ""
			}
		],
		"pageNum": 0,
		"pageSize": 0,
		"pages": 0
	},
	"timestamp": 0
}
```


## 删除文件


**接口地址**:`/api/v1/file/{fileId}`


**请求方式**:`DELETE`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|fileId||path|true|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


# AI客服


## 更新知识


**接口地址**:`/api/v1/ai/knowledge/{id}`


**请求方式**:`PUT`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "title": "",
  "content": "",
  "category": "",
  "tags": "",
  "priority": 0
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|aiKnowledgeDTO|知识库添加请求|body|true|AiKnowledgeDTO|AiKnowledgeDTO|
|&emsp;&emsp;title|知识标题||true|string||
|&emsp;&emsp;content|知识内容||true|string||
|&emsp;&emsp;category|分类||false|string||
|&emsp;&emsp;tags|标签，逗号分隔||false|string||
|&emsp;&emsp;priority|优先级||false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 删除知识


**接口地址**:`/api/v1/ai/knowledge/{id}`


**请求方式**:`DELETE`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 获取AI配置


**接口地址**:`/api/v1/ai/config`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


暂无


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultMapStringObject|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 更新AI配置


**接口地址**:`/api/v1/ai/config`


**请求方式**:`PUT`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "aiModel": "",
  "apiKey": "",
  "apiEndpoint": "",
  "modelParams": "",
  "systemPrompt": "",
  "maxContextLength": 0
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|aiConfigDTO|AI配置更新请求|body|true|AiConfigDTO|AiConfigDTO|
|&emsp;&emsp;aiModel|AI模型，如 openai-gpt4, claude-3-opus||true|string||
|&emsp;&emsp;apiKey|API密钥||false|string||
|&emsp;&emsp;apiEndpoint|API端点URL||false|string||
|&emsp;&emsp;modelParams|模型参数，JSON格式||false|string||
|&emsp;&emsp;systemPrompt|系统提示词||false|string||
|&emsp;&emsp;maxContextLength|最大上下文长度||false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 添加知识


**接口地址**:`/api/v1/ai/knowledge`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "title": "",
  "content": "",
  "category": "",
  "tags": "",
  "priority": 0
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|aiKnowledgeDTO|知识库添加请求|body|true|AiKnowledgeDTO|AiKnowledgeDTO|
|&emsp;&emsp;title|知识标题||true|string||
|&emsp;&emsp;content|知识内容||true|string||
|&emsp;&emsp;category|分类||false|string||
|&emsp;&emsp;tags|标签，逗号分隔||false|string||
|&emsp;&emsp;priority|优先级||false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultLong|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||integer(int64)|integer(int64)|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": 0,
	"timestamp": 0
}
```


## 结束对话


**接口地址**:`/api/v1/ai/conversation/{id}/end`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultVoid|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 发起对话


**接口地址**:`/api/v1/ai/chat`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "sessionId": "",
  "message": "",
  "stream": false,
  "visitorId": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|aiChatRequest|AI对话请求|body|true|AiChatRequest|AiChatRequest|
|&emsp;&emsp;sessionId|会话ID，首次对话为空||false|string||
|&emsp;&emsp;message|消息内容||true|string||
|&emsp;&emsp;stream|是否流式返回||false|boolean||
|&emsp;&emsp;visitorId|访客ID，未登录用户使用||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultAiChatResponse|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||AiChatResponse|AiChatResponse|
|&emsp;&emsp;sessionId|会话ID|string||
|&emsp;&emsp;conversationId|对话ID|integer(int64)||
|&emsp;&emsp;messageId|消息ID|integer(int64)||
|&emsp;&emsp;content|回复内容|string||
|&emsp;&emsp;tokens|Token消耗|integer(int32)||
|&emsp;&emsp;knowledgeUsed|使用的知识库ID列表|array|integer(int64)|
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"sessionId": "",
		"conversationId": 0,
		"messageId": 0,
		"content": "",
		"tokens": 0,
		"knowledgeUsed": []
	},
	"timestamp": 0
}
```


## 流式对话（SSE）


**接口地址**:`/api/v1/ai/chat/stream`


**请求方式**:`POST`


**请求数据类型**:`application/x-www-form-urlencoded,application/json`


**响应数据类型**:`*/*`


**接口描述**:


**请求示例**:


```javascript
{
  "sessionId": "",
  "message": "",
  "stream": false,
  "visitorId": ""
}
```


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|aiChatRequest|AI对话请求|body|true|AiChatRequest|AiChatRequest|
|&emsp;&emsp;sessionId|会话ID，首次对话为空||false|string||
|&emsp;&emsp;message|消息内容||true|string||
|&emsp;&emsp;stream|是否流式返回||false|boolean||
|&emsp;&emsp;visitorId|访客ID，未登录用户使用||false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|SseEmitter|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|timeout||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"timeout": 0
}
```


## 获取AI统计


**接口地址**:`/api/v1/ai/statistics`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|startDate||query|false|string||
|endDate||query|false|string||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultMapStringObject|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 热点问题分析


**接口地址**:`/api/v1/ai/statistics/hot-topics`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|limit||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultListMapStringObject|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||array||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": [],
	"timestamp": 0
}
```


## 获取知识列表


**接口地址**:`/api/v1/ai/knowledge/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|category||query|false|string||
|keyword||query|false|string||
|page||query|false|integer(int32)||
|size||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultPageResultMapStringObject|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||PageResultMapStringObject|PageResultMapStringObject|
|&emsp;&emsp;total||integer(int64)||
|&emsp;&emsp;list||array|object|
|&emsp;&emsp;pageNum||integer(int32)||
|&emsp;&emsp;pageSize||integer(int32)||
|&emsp;&emsp;pages||integer(int32)||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {
		"total": 0,
		"list": [],
		"pageNum": 0,
		"pageSize": 0,
		"pages": 0
	},
	"timestamp": 0
}
```


## 获取对话历史


**接口地址**:`/api/v1/ai/conversation/{id}/messages`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|id||path|true|integer(int64)||
|page||query|false|integer(int32)||
|size||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultMapStringObject|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```


## 获取对话列表


**接口地址**:`/api/v1/ai/conversation/list`


**请求方式**:`GET`


**请求数据类型**:`application/x-www-form-urlencoded`


**响应数据类型**:`*/*`


**接口描述**:


**请求参数**:


| 参数名称 | 参数说明 | 请求类型    | 是否必须 | 数据类型 | schema |
| -------- | -------- | ----- | -------- | -------- | ------ |
|visitorId||query|false|string||
|page||query|false|integer(int32)||
|size||query|false|integer(int32)||


**响应状态**:


| 状态码 | 说明 | schema |
| -------- | -------- | ----- | 
|200|OK|ResultMapStringObject|


**响应参数**:


| 参数名称 | 参数说明 | 类型 | schema |
| -------- | -------- | ----- |----- | 
|code||integer(int32)|integer(int32)|
|message||string||
|data||object||
|timestamp||integer(int64)|integer(int64)|


**响应示例**:
```javascript
{
	"code": 0,
	"message": "",
	"data": {},
	"timestamp": 0
}
```