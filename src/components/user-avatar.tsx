"use client"

import { useState, useRef } from "react"
import { useMutation } from "@apollo/client/react";
import { IconCamera, IconLoader2 } from "@tabler/icons-react"
import { toast } from "sonner"

import { Avatar } from "@/components/ui/avatar"
import { UPDATE_USER, GET_CURRENT_USER } from "@/modules/auth/graphql"
import { IUser } from "@/modules/auth/types"
import { cn } from "@/lib/utils"

interface UserAvatarProps {
  user: IUser
  className?: string
  editable?: boolean
  fallbackClassName?: string
}

export function UserAvatar({
  user,
  className,
  editable = false,
  fallbackClassName,
}: UserAvatarProps) {
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [updateUser] = useMutation(UPDATE_USER, {
    onCompleted: (data: any) => {
      toast.success("Avatar updated successfully")
    },
    onError: (error: any) => {
      toast.error(`Failed to update avatar: ${error.message}`)
    }
  })

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)

    // 1. Upload file to server
    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await fetch("http://localhost:4000/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Upload failed")
      }

      const data = await response.json()
      const avatarUrl = data.url

      // 2. Update user profile with new avatar URL
      await updateUser({
        variables: {
          id: user.id,
          avatar: avatarUrl,
        },
        refetchQueries: [GET_CURRENT_USER],
      })

    } catch (error) {
      console.error("Error uploading avatar:", error)
      toast.error("Failed to upload avatar")
    } finally {
      setIsUploading(false)
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const handleAvatarClick = () => {
    if (editable && !isUploading) {
      fileInputRef.current?.click()
    }
  }

  return (
    <div className={cn("relative group", className)}>
      <Avatar
        className={cn(
          "h-8 w-8",
          editable && "cursor-pointer hover:opacity-90 transition-opacity",
          className
        )}
        onClick={handleAvatarClick}
      >
        <Avatar.Image src={user?.avatar} alt={user.name} />
        <Avatar.Fallback className={cn("rounded-lg", fallbackClassName)}>
          {user.name.substring(0, 2).toUpperCase()}
        </Avatar.Fallback>

        {editable && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
            <IconCamera className="w-4 h-4 text-white" />
          </div>
        )}

        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
            <IconLoader2 className="w-4 h-4 text-white animate-spin" />
          </div>
        )}
      </Avatar>

      {editable && (
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isUploading}
        />
      )}
    </div>
  )
}
