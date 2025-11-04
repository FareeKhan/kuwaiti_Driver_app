import React, { useState, useMemo } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Spacing } from '../../components';
import { HomeStyle } from '../../styles';
import { useTranslation } from "react-i18next";
import { useTheme } from '@react-navigation/native';
import { SH } from "../../utils";
import images from "../../index";
import moment from 'moment';

const OnGoingFlatFun = (props) => {
   const { item, onPress ,selectedAppName} = props;
   const { t } = useTranslation();
   const { Colors } = useTheme();
   const HomeStyles = useMemo(() => HomeStyle(Colors), [Colors]);
//   const { userdata } = props?.data;
  const data = props?.data;


   const TextStatusShow = (text) => {

      if(text == 'confirmed'){
          return "confirmed";
      }else if(text == 'prepared'){
         return "Fulfilled";
      }else if(text == 'on_the_way'){
         return "Assigned";
      }else if(text == 'on_the_way_accepted'){
         return "Accepted";
      }else if(text == 'on_the_way_rejected'){
         return "Rejected";
      }else if(text == 'delivered'){
         return "Delivered";
      }else{
         return "confirmed";
      }
      return "confirmed";
  }


   const wareHouseSelection = {
    Kuwaiti: 'Kuwaiti ',
    Diva: 'Diva ',
    Zain: 'Zain '
  }

  const pickup_point = wareHouseSelection[selectedAppName]


   return (
      <TouchableOpacity onPress={() => onPress()} style={HomeStyles.onGoingBox}>
        <Spacing space={SH(5)} />
         <View style={HomeStyles.flexRowAlCeJusSpbtn}>
            <Text style={HomeStyles.pickFoodText}>Pick Order</Text>
            <Text style={[HomeStyles.pickFoodText, HomeStyles.textRightClass],{textTransform:"uppercase"}}>{item?.order_status?.status === "assigned" ? `Assigned to ${item?.order_status?.driver?.name}` : (TextStatusShow(item?.order_status?.status))}</Text>
         </View>
         <Spacing space={SH(10)} />
         <View style={HomeStyles.flexRowAlCeJusSpbtn}>
            <Text style={HomeStyles.orderidText}>Order ID:{' '}#{item?.id}</Text>
            <Text style={[HomeStyles.orderTimeDateText, HomeStyles.textRightClass]}>Order Date: {moment(item?.created_at).format("MMM DD YYYY")}</Text>
         </View>
       <Spacing space={SH(10)} />
      
         <Spacing space={SH(15)} />
          <View style={HomeStyles.flexrowAlcne}>
            <View style={[HomeStyles.widthEqual, HomeStyles.activeBorder]}>
               <Text style={HomeStyles.labelText}>{pickup_point}</Text>
               <Spacing space={SH(5)} />
               <Text style={HomeStyles.pointlabelText}>Pickup Point</Text>
            </View>
            <View style={HomeStyles.centerLine}>
               <Image source={images.deliverybike} style={HomeStyles.bikeImg} />
            </View>
            {/* <View style={HomeStyles.widthEqual}>
               <Text style={HomeStyles.labelText}>{item.shipping_address.block + " " + item.shipping_address.area + " " + item.shipping_address.city}</Text>
               <Spacing space={SH(5)} />
               <Text style={HomeStyles.pointlabelText}>{t("Delivery_Point_Label")}</Text>
            </View> */}


             <View style={HomeStyles.widthEqual}>
               <Text style={HomeStyles.labelText}>{item?.address?.house + " " + item?.address?.street + " " + item?.address?.city+ " " + item?.address?.country}</Text>
               <Spacing space={SH(5)} />
               <Text style={HomeStyles.pointlabelText}>{t("Delivery_Point_Label")}</Text>
            </View>
         </View> 
         <Spacing space={SH(5)} />
      </TouchableOpacity>
   )
}

export default OnGoingFlatFun