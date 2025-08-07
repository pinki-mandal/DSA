arr=[3,7,4,6]
target=10
function twosum(nums,target){
    let seen=new Map();
    for (i=0;i<nums.length;i++){
        const num=nums[i];
        const required=target-num;
        if (seen.has (required)){
            return [seen.get(required),i];
        }
        seen.set(num,i);

    }
    return []
}
const result =twosum(arr,target);
console.log(result)